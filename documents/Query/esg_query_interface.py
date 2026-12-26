import os
import chromadb
import re
import time
import requests
import logging
from typing import List, Optional, Dict, Any
import json

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Configuration
CHROMA_DIR = os.getenv("CHROMA_DIR", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "chroma_db"))
OLLAMA_ENDPOINT = "http://localhost:90/nomic-embed-text/api/embeddings"

class OllamaEmbedder:
    def __init__(self, endpoint: str):
        self.endpoint = endpoint
        self.session = requests.Session()
        self.session.headers.update({"Content-Type": "application/json"})
        self.max_retries = 3
        self.retry_delay = 1

    def clean_text(self, text: str) -> str:
        """Clean and normalize text for embedding"""
        text = re.sub(r'\s+', ' ', text.strip())
        text = text.replace('\x00', '').replace('\ufeff', '')
        return text if text.strip() else "Empty document content"

    def embed_text(self, text: str, model: str = "nomic-embed-text:v1.5") -> Optional[List[float]]:
        """Generate embedding for query text"""
        if not text.strip():
            logger.warning("Empty text for embedding")
            return None

        cleaned_text = self.clean_text(text)
        
        # Truncate queries if too long
        if len(cleaned_text) > 1000:  # Queries should be shorter
            cleaned_text = cleaned_text[:1000]
            logger.warning("Query truncated to 1000 characters")

        for attempt in range(self.max_retries):
            try:
                response = self.session.post(
                    self.endpoint,
                    json={
                        "model": model, 
                        "prompt": cleaned_text, 
                        "stream": False
                    },
                    timeout=60
                )
                
                if response.status_code == 200:
                    result = response.json()
                    embedding = result.get("embedding")
                    if embedding:
                        logger.debug(f"Generated embedding with dimension {len(embedding)}")
                        return embedding
                    else:
                        logger.error("No embedding in response")
                else:
                    logger.error(f"HTTP {response.status_code}: {response.text}")
                    
            except Exception as e:
                logger.error(f"Embedding failed on attempt {attempt + 1}: {e}")
                if attempt < self.max_retries - 1:
                    time.sleep(self.retry_delay)
                    
        return None

class ESGQueryInterface:
    def __init__(self, chroma_dir: str, embedder: OllamaEmbedder):
        self.client = chromadb.PersistentClient(path=chroma_dir)
        self.embedder = embedder
        self.collections = self._load_collections()
        
    def _load_collections(self) -> Dict[str, Any]:
        """Load all available collections"""
        collections = {}
        try:
            for col in self.client.list_collections():
                collections[col.name] = {
                    'collection': col,
                    'count': col.count(),
                    'metadata': col.metadata
                }
            logger.info(f"Loaded {len(collections)} collections")
            return collections
        except Exception as e:
            logger.error(f"Error loading collections: {e}")
            return {}
    
    def list_collections(self):
        """Display available collections"""
        print("\n" + "="*60)
        print("AVAILABLE ESG COLLECTIONS")
        print("="*60)
        
        for name, info in self.collections.items():
            esg_type = info['metadata'].get('esg_type', 'Unknown')
            count = info['count']
            print(f"📊 {name.upper()}")
            print(f"   Type: {esg_type}")
            print(f"   Documents: {count} chunks")
            print()
    
    def query_collection(self, collection_name: str, query: str, n_results: int = 10, 
                        show_metadata: bool = False) -> List[Dict]:
        """Query a specific collection"""
        if collection_name not in self.collections:
            available = list(self.collections.keys())
            logger.error(f"Collection '{collection_name}' not found. Available: {available}")
            return []
        
        logger.info(f"Querying collection '{collection_name}' with: {query[:50]}...")
        
        # Generate query embedding
        query_vector = self.embedder.embed_text(query)
        if not query_vector:
            logger.error("Failed to generate query embedding")
            return []
        
        try:
            collection = self.collections[collection_name]['collection']
            results = collection.query(
                query_embeddings=[query_vector],
                n_results=n_results,
                include=['documents', 'metadatas', 'distances']
            )
            
            # Process and format results
            formatted_results = []
            for i, (doc, meta, distance) in enumerate(zip(
                results["documents"][0], 
                results["metadatas"][0],
                results["distances"][0]
            )):
                formatted_results.append({
                    'rank': i + 1,
                    'document': doc,
                    'metadata': meta,
                    'similarity_score': 1 - distance,  # Convert distance to similarity
                    'distance': distance
                })
            
            logger.info(f"Found {len(formatted_results)} results")
            return formatted_results
            
        except Exception as e:
            logger.error(f"Query failed: {e}")
            return []
    
    def query_all_collections(self, query: str, n_results_per_collection: int = 5) -> Dict[str, List[Dict]]:
        """Query all collections and return combined results"""
        all_results = {}
        
        for collection_name in self.collections.keys():
            results = self.query_collection(collection_name, query, n_results_per_collection)
            if results:
                all_results[collection_name] = results
        
        return all_results
    
    def display_results(self, results: List[Dict], max_results: int = 10, 
                       snippet_length: int = 300):
        """Display query results in a clean format"""
        if not results:
            print("❌ No results found")
            return
        
        print(f"\n🔍 TOP {min(len(results), max_results)} RESULTS")
        print("="*80)
        
        seen_snippets = set()
        displayed = 0
        
        for result in results:
            if displayed >= max_results:
                break
                
            doc = result['document']
            meta = result['metadata']
            score = result['similarity_score']
            
            # Create snippet and check for duplicates
            snippet = doc.strip()[:snippet_length]
            if snippet in seen_snippets:
                continue
            seen_snippets.add(snippet)
            displayed += 1
            
            print(f"\n📄 RESULT #{displayed} (Similarity: {score:.3f})")
            print("-" * 50)
            print(f"Source: {meta.get('source_file', 'Unknown')}")
            print(f"Category: {meta.get('esg_category', 'Unknown')}")
            
            if 'chunk_index' in meta:
                print(f"Chunk: {meta['chunk_index'] + 1}/{meta.get('total_chunks', '?')}")
            
            print(f"\nContent:")
            print(snippet + "..." if len(doc) > snippet_length else snippet)
            print()
    
    def semantic_search(self, query: str, category: str = None, top_k: int = 15):
        """Advanced semantic search with optional category filtering"""
        print(f"\n🔎 SEMANTIC SEARCH: '{query}'")
        
        if category:
            # Search specific category
            collection_name = f"esg_{category.lower()}"
            if collection_name in self.collections:
                print(f"🎯 Searching in {category.upper()} category...")
                results = self.query_collection(collection_name, query, top_k)
                self.display_results(results, top_k)
            else:
                print(f"❌ Category '{category}' not found")
        else:
            # Search all collections
            print("🌐 Searching across ALL ESG categories...")
            all_results = self.query_all_collections(query, top_k // 3)
            
            # Combine and sort by similarity score
            combined_results = []
            for collection_name, results in all_results.items():
                for result in results:
                    result['collection'] = collection_name
                    combined_results.append(result)
            
            # Sort by similarity score (highest first)
            combined_results.sort(key=lambda x: x['similarity_score'], reverse=True)
            
            self.display_results(combined_results[:top_k], top_k)

def main():
    """Main interactive interface"""
    print("🌱 ESG ChromaDB Query Interface")
    print("=" * 50)
    
    # Initialize
    try:
        embedder = OllamaEmbedder(OLLAMA_ENDPOINT)
        esg_interface = ESGQueryInterface(CHROMA_DIR, embedder)
        
        if not esg_interface.collections:
            print("❌ No collections found. Please run the document processor first.")
            return
            
    except Exception as e:
        logger.error(f"Initialization failed: {e}")
        return
    
    # Show available collections
    esg_interface.list_collections()
    
    # Interactive query loop
    print("💡 USAGE EXAMPLES:")
    print("• 'governance roles GSSB' - Search for GSSB governance roles")
    print("• 'environmental impact climate' - Find climate-related content")
    print("• 'social responsibility employees' - Search social aspects")
    print("• 'quit' - Exit the interface")
    print()
    
    while True:
        try:
            query = input("🔍 Enter your search query (or 'quit'): ").strip()
            
            if query.lower() in ['quit', 'exit', 'q']:
                print("👋 Goodbye!")
                break
            
            if not query:
                continue
            
            # Check if user wants to search specific category
            category = None
            for cat in ['environnement', 'gouvernance', 'social']:
                if cat in query.lower():
                    category = cat
                    break
            
            # Perform search
            start_time = time.time()
            esg_interface.semantic_search(query, category, top_k=10)
            search_time = time.time() - start_time
            print(f"⏱️  Search completed in {search_time:.2f} seconds")
            
        except KeyboardInterrupt:
            print("\n👋 Goodbye!")
            break
        except Exception as e:
            logger.error(f"Search error: {e}")
            continue

if __name__ == "__main__":
    main()