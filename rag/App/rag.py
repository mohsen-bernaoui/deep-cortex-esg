from langchain.vectorstores import Chroma
from langchain.embeddings import HuggingFaceEmbeddings
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.document_loaders import DirectoryLoader, PyPDFLoader
from .config import settings
import os

class ESGRetriever:
    def __init__(self):
        self.embedding = HuggingFaceEmbeddings(
            model_name=settings.EMBEDDING_MODEL
        )
        self.vectorstore = None
        self.load_documents()
    
    def load_documents(self):
        if not os.path.exists(settings.CHROMA_PERSIST_DIR):
            os.makedirs(settings.CHROMA_PERSIST_DIR, exist_ok=True)
            self._initialize_vectorstore()
        else:
            self.vectorstore = Chroma(
                persist_directory=settings.CHROMA_PERSIST_DIR,
                embedding_function=self.embedding
            )
    
    def _load_pdfs_by_type(self, esg_type: str):
        path = os.path.join(settings.ESG_DOCUMENTS_PATH, esg_type.capitalize())
        if not os.path.exists(path):
            return []
        
        loader = DirectoryLoader(
            path,
            glob="**/*.pdf",
            loader_cls=PyPDFLoader,
            show_progress=True
        )
        
        documents = loader.load()
        for doc in documents:
            doc.metadata["esg_type"] = esg_type.lower()
            doc.metadata["source"] = f"{esg_type}/{os.path.basename(doc.metadata['source'])}"
        
        return documents
    
    def _initialize_vectorstore(self):
        all_documents = []
        for esg_type in ["environnement", "social", "gouvernance"]:
            docs = self._load_pdfs_by_type(esg_type)
            all_documents.extend(docs)
        
        if not all_documents:
            raise ValueError(f"No PDF documents found at {settings.ESG_DOCUMENTS_PATH}")
        
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200
        )
        texts = text_splitter.split_documents(all_documents)
        
        self.vectorstore = Chroma.from_documents(
            documents=texts,
            embedding=self.embedding,
            persist_directory=settings.CHROMA_PERSIST_DIR
        )
    
    def get_relevant_documents(self, query: str, esg_type: str, k: int = 3):
        filter = {"esg_type": esg_type.lower()}
        return self.vectorstore.similarity_search(
            query=query,
            k=k,
            filter=filter
        )