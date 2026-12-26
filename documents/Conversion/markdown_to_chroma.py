import os
import requests
import chromadb
import frontmatter
from tqdm import tqdm
import hashlib
import logging
import time
import json
from typing import List, Optional
import re

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Configuration
BASE_DIR = os.getenv("BASE_DIR", os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
ESG_FOLDERS = ["Environnement", "Gouvernance", "Social"]
MARKDOWN_DIR = os.path.join(BASE_DIR, "ESG_Markdown_Documents")
CHROMA_DIR = os.path.join(BASE_DIR, "chroma_db")
OLLAMA_ENDPOINT = "http://localhost:90/nomic-embed-text/api/embeddings"

class OllamaEmbedder:
    def __init__(self, endpoint: str):
        self.endpoint = endpoint
        self.session = requests.Session()
        self.session.headers.update({"Content-Type": "application/json"})
        self.max_retries = 3
        self.retry_delay = 2
    
    def clean_text(self, text: str) -> str:
        """Clean and normalize text for embedding"""
        # Remove excessive whitespace and normalize
        text = re.sub(r'\s+', ' ', text.strip())
        
        # Remove or replace problematic characters
        text = text.replace('\x00', '')  # Remove null bytes
        text = text.replace('\ufeff', '')  # Remove BOM
        
        # Ensure text is not empty after cleaning
        if not text.strip():
            return "Empty document content"
        
        return text
    
    def embed_text(self, text: str, model: str = "nomic-embed-text:v1.5") -> Optional[List[float]]:
        """Get embeddings from Ollama endpoint with retry logic"""
        if not text or not text.strip():
            logger.warning("Empty text provided for embedding")
            return None
        
        # Clean the text
        cleaned_text = self.clean_text(text)
        
        # Truncate if too long (nomic-embed-text-v1.5 has 8192 context length)
        if len(cleaned_text) > 7000:  # Conservative limit for ~1750 tokens
            cleaned_text = cleaned_text[:7000]
            logger.debug(f"Text truncated to 7000 characters for optimal embedding")
        
        for attempt in range(self.max_retries):
            try:
                # Prepare the request data
                data = {
                    "model": model,
                    "prompt": cleaned_text,
                    "stream": False
                }

                logger.debug(f"Sending embedding request (attempt {attempt + 1})")
                
                response = self.session.post(
                    self.endpoint,
                    json=data,
                    timeout=120
                )
                
                if response.status_code != 200:
                    logger.error(f"HTTP {response.status_code}: {response.text}")
                    if attempt < self.max_retries - 1:
                        time.sleep(self.retry_delay * (attempt + 1))
                        continue
                    else:
                        raise requests.exceptions.HTTPError(f"HTTP {response.status_code}")
                
                # Parse the response
                try:
                    result = response.json()
                except json.JSONDecodeError as e:
                    logger.error(f"Failed to parse JSON response: {response.text[:200]}")
                    raise
                
                if "embedding" not in result:
                    logger.error(f"No embedding in response: {result}")
                    raise ValueError("No embedding found in response")
                
                embedding = result["embedding"]
                if not isinstance(embedding, list) or len(embedding) == 0:
                    raise ValueError("Invalid embedding format")
                
                logger.debug(f"Successfully generated embedding of dimension {len(embedding)}")
                return embedding
                
            except requests.exceptions.Timeout:
                logger.warning(f"Timeout on attempt {attempt + 1}")
                if attempt < self.max_retries - 1:
                    time.sleep(self.retry_delay * (attempt + 1))
                    continue
                else:
                    raise
                    
            except Exception as e:
                logger.error(f"Embedding attempt {attempt + 1} failed: {str(e)}")
                if attempt < self.max_retries - 1:
                    time.sleep(self.retry_delay * (attempt + 1))
                    continue
                else:
                    raise
        
        return None

def generate_doc_id(filepath: str) -> str:
    """Generate consistent document ID from filepath"""
    return hashlib.md5(filepath.encode()).hexdigest()

def chunk_text(text: str, max_length: int = 6000, overlap: int = 500) -> List[str]:
    """
    Chunk text optimally for nomic-embed-text-v1.5 (8192 context length)
    Using 6000 chars (~1500 tokens) to stay well within limits
    """
    if len(text) <= max_length:
        return [text]
    
    chunks = []
    start = 0
    
    while start < len(text):
        end = start + max_length
        
        if end >= len(text):
            chunks.append(text[start:])
            break
        
        # Try to break at natural boundaries (prioritized)
        chunk = text[start:end]
        
        # Look for natural break points in order of preference
        for separator in ['\n\n\n', '\n\n', '. ', '! ', '? ', '.\n', '\n', '; ', ', ']:
            last_sep = chunk.rfind(separator)
            if last_sep > max_length * 0.3:  # More flexible breaking
                end = start + last_sep + len(separator)
                break
        
        chunks.append(text[start:end])
        start = end - overlap  # Add overlap for context preservation
    
    return [chunk.strip() for chunk in chunks if chunk.strip()]

def test_embedding_connection():
    """Test the embedding service connection"""
    logger.info("Testing embedding service connection...")
    embedder = OllamaEmbedder(OLLAMA_ENDPOINT)
    
    try:
        test_embedding = embedder.embed_text("This is a test sentence.")
        if test_embedding:
            logger.info(f"✓ Embedding service working. Dimension: {len(test_embedding)}")
            return True
        else:
            logger.error("✗ Embedding service returned None")
            return False
    except Exception as e:
        logger.error(f"✗ Embedding service test failed: {str(e)}")
        return False

def process_markdown_files():
    """Main function to process markdown files and create ChromaDB collections"""
    
    # Test connection first
    if not test_embedding_connection():
        logger.error("Cannot proceed without working embedding service")
        return
    
    # Ensure ChromaDB directory exists
    os.makedirs(CHROMA_DIR, exist_ok=True)
    
    # Initialize ChromaDB client
    try:
        client = chromadb.PersistentClient(path=CHROMA_DIR)
        logger.info(f"ChromaDB client initialized at: {CHROMA_DIR}")
    except Exception as e:
        logger.error(f"Failed to initialize ChromaDB client: {str(e)}")
        return
    
    # Initialize embedder
    embedder = OllamaEmbedder(OLLAMA_ENDPOINT)
    
    # Process each ESG category
    for category in ESG_FOLDERS:
        logger.info(f"\n{'='*50}")
        logger.info(f"Processing {category} documents...")
        logger.info(f"{'='*50}")
        
        try:
            # Get or create collection
            collection_name = f"esg_{category.lower()}"
            collection = client.get_or_create_collection(
                name=collection_name,
                metadata={"esg_type": category, "created_at": str(time.time())}
            )
            logger.info(f"Collection '{collection_name}' ready")
            
            # Get markdown files
            category_path = os.path.join(MARKDOWN_DIR, category)
            if not os.path.exists(category_path):
                logger.warning(f"Directory not found: {category_path}")
                continue
                
            md_files = [f for f in os.listdir(category_path) if f.endswith('.md')]
            logger.info(f"Found {len(md_files)} markdown files")
            
            if not md_files:
                logger.warning(f"No markdown files found in {category_path}")
                continue
            
            successful_files = 0
            total_chunks = 0
            
            # Process each markdown file
            for filename in tqdm(md_files, desc=f"Processing {category}"):
                file_path = os.path.join(category_path, filename)
                
                try:
                    # Read markdown file
                    with open(file_path, 'r', encoding='utf-8') as f:
                        post = frontmatter.load(f)
                    
                    # Skip if content is empty
                    if not post.content or not post.content.strip():
                        logger.warning(f"Skipping empty file: {filename}")
                        continue
                    
                    logger.info(f"Processing: {filename} ({len(post.content)} characters)")
                    
                    # Generate document ID
                    doc_id = generate_doc_id(file_path)
                    
                    # Chunk the document
                    chunks = chunk_text(post.content)
                    logger.debug(f"Created {len(chunks)} chunks")
                    
                    # Process chunks in smaller batches for better progress tracking
                    embeddings = []
                    documents = []
                    chunk_metadatas = []
                    
                    logger.info(f"Processing {len(chunks)} chunks for {filename}")
                    
                    for i, chunk in enumerate(chunks):
                        try:
                            # Show progress for large files
                            if len(chunks) > 10 and i % 10 == 0:
                                logger.info(f"Progress: {i}/{len(chunks)} chunks processed")
                            
                            # Small delay to avoid overwhelming the service
                            if i > 0 and i % 5 == 0:  # Slightly longer delay every 5 chunks
                                time.sleep(0.2)
                            elif i > 0:
                                time.sleep(0.05)
                            
                            embedding = embedder.embed_text(chunk)
                            if embedding:
                                embeddings.append(embedding)
                                documents.append(chunk)
                                
                                # Prepare metadata for this chunk
                                chunk_metadata = {
                                    "source_file": filename,
                                    "esg_category": category,
                                    "chunk_index": i,
                                    "total_chunks": len(chunks),
                                    "doc_id": doc_id,
                                    "chunk_length": len(chunk),
                                    **{k: str(v) for k, v in post.metadata.items()}
                                }
                                chunk_metadatas.append(chunk_metadata)
                            else:
                                logger.warning(f"Failed to embed chunk {i} of {filename}")
                                
                        except Exception as e:
                            logger.error(f"Error embedding chunk {i} of {filename}: {str(e)}")
                            continue
                    
                    if not embeddings:
                        logger.error(f"No valid embeddings generated for {filename}")
                        continue
                    
                    # Add chunks to ChromaDB in batches to avoid memory issues
                    batch_size = 50
                    for batch_start in range(0, len(embeddings), batch_size):
                        batch_end = min(batch_start + batch_size, len(embeddings))
                        
                        batch_ids = [f"{doc_id}_chunk_{batch_start + i}" for i in range(batch_end - batch_start)]
                        batch_embeddings = embeddings[batch_start:batch_end]
                        batch_documents = documents[batch_start:batch_end]
                        batch_metadatas = chunk_metadatas[batch_start:batch_end]
                        
                        # Add to ChromaDB collection
                        collection.upsert(
                            ids=batch_ids,
                            embeddings=batch_embeddings,
                            documents=batch_documents,
                            metadatas=batch_metadatas
                        )
                        
                        if len(embeddings) > batch_size:
                            logger.info(f"Added batch {batch_start//batch_size + 1} ({batch_end}/{len(embeddings)} chunks)")
                    
                    successful_files += 1
                    total_chunks += len(embeddings)
                    logger.info(f"✓ {filename}: {len(embeddings)} chunks added successfully")

                except Exception as e:
                    logger.error(f"Error processing {filename}: {str(e)}")
                    continue
            
            logger.info(f"Category {category} complete: {successful_files}/{len(md_files)} files, {total_chunks} total chunks")
            
        except Exception as e:
            logger.error(f"Error processing category {category}: {str(e)}")
            continue
    
    # Final summary
    logger.info(f"\n{'='*50}")
    logger.info("Processing complete! ChromaDB collections summary:")
    logger.info(f"{'='*50}")
    
    try:
        collections = client.list_collections()
        for col in collections:
            count = col.count()
            logger.info(f"- {col.name}: {count} chunks")
    except Exception as e:
        logger.error(f"Error getting collection summary: {str(e)}")

def query_test():
    """Test function to verify the collections work"""
    logger.info("\nTesting collections with sample queries...")
    
    try:
        client = chromadb.PersistentClient(path=CHROMA_DIR)
        embedder = OllamaEmbedder(OLLAMA_ENDPOINT)
        
        for category in ESG_FOLDERS:
            collection_name = f"esg_{category.lower()}"
            try:
                collection = client.get_collection(collection_name)
                
                # Test query
                test_query = f"What are the key aspects of {category.lower()}?"
                query_embedding = embedder.embed_text(test_query)
                
                if query_embedding:
                    results = collection.query(
                        query_embeddings=[query_embedding],
                        n_results=2
                    )
                    
                    logger.info(f"\n{category} collection test:")
                    logger.info(f"Query: {test_query}")
                    logger.info(f"Found {len(results['documents'][0])} results")
                    
                    for i, doc in enumerate(results['documents'][0]):
                        logger.info(f"Result {i+1}: {doc[:100]}...")
                        
            except Exception as e:
                logger.error(f"Error testing {category} collection: {str(e)}")
                
    except Exception as e:
        logger.error(f"Error in query test: {str(e)}")

if __name__ == "__main__":
    try:
        process_markdown_files()
        
        # Uncomment to run test queries
        # query_test()
        
    except KeyboardInterrupt:
        logger.info("Process interrupted by user")
    except Exception as e:
        logger.error(f"Unexpected error: {str(e)}")