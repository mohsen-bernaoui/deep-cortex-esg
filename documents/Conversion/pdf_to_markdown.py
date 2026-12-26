import os
import fitz  
from datetime import datetime
import yaml
import re 

# Configuration
BASE_DIR = os.getenv("BASE_DIR", os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
ESG_FOLDERS = ["Environnement", "Gouvernance", "Social"]
OUTPUT_DIR = os.path.join(BASE_DIR, "ESG_Markdown_Documents")

def clean_text(text):
    """Clean and normalize the extracted text"""
    # Replace multiple whitespaces with single space
    text = re.sub(r'\s+', ' ', text.strip())
    # Remove null bytes
    text = text.replace('\x00', '')
    # Remove BOM (Byte Order Mark)
    text = text.replace('\ufeff', '')
    # Remove other non-printable characters
    text = ''.join(char for char in text if char.isprintable() or char in {'\n', '\t', '\r'})
    return text

def extract_pdf_metadata(pdf_path):
    """Extract metadata from PDF file"""
    doc = fitz.open(pdf_path)
    metadata = doc.metadata
    
    # Convert dates to readable format
    if metadata.get("creationDate"):
        metadata["creationDate"] = parse_pdf_date(metadata["creationDate"])
    if metadata.get("modDate"):
        metadata["modDate"] = parse_pdf_date(metadata["modDate"])
    
    # Add page count
    metadata["pageCount"] = doc.page_count
    doc.close()
    return metadata

def parse_pdf_date(pdf_date):
    """Parse PDF date format into readable string"""
    try:
        # PDF date format: D:YYYYMMDDHHmmSSOHH'mm'
        date_str = pdf_date[2:16]  # Extract YYYYMMDDHHmmSS
        return datetime.strptime(date_str, "%Y%m%d%H%M%S").strftime("%Y-%m-%d %H:%M:%S")
    except:
        return pdf_date

def pdf_to_markdown(pdf_path, md_path):
    """Convert PDF to Markdown with metadata"""
    # Extract content
    doc = fitz.open(pdf_path)
    text = ""
    for page in doc:
        page_text = page.get_text("text")
        text += clean_text(page_text) + "\n\n"
    
    # Extract metadata
    metadata = extract_pdf_metadata(pdf_path)
    metadata["source_file"] = os.path.basename(pdf_path)
    metadata["conversion_date"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    # Create markdown with YAML frontmatter
    yaml_metadata = yaml.dump(metadata, allow_unicode=True, sort_keys=False)
    markdown_content = f"---\n{yaml_metadata}---\n\n{text}"
    
    # Save markdown file
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write(markdown_content)
    
    doc.close()

def main():
    # Create output directory
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    # Process each ESG category
    for category in ESG_FOLDERS:
        category_output_dir = os.path.join(OUTPUT_DIR, category)
        os.makedirs(category_output_dir, exist_ok=True)
        
        category_path = os.path.join(BASE_DIR, "ESG Documents", category)
        
        for filename in os.listdir(category_path):
            if filename.lower().endswith('.pdf'):
                pdf_path = os.path.join(category_path, filename)
                md_filename = os.path.splitext(filename)[0] + '.md'
                md_path = os.path.join(category_output_dir, md_filename)
                
                print(f"Converting {pdf_path} to {md_path}")
                try:
                    pdf_to_markdown(pdf_path, md_path)
                except Exception as e:
                    print(f"Error converting {pdf_path}: {str(e)}")
    
    print("Conversion complete!")

if __name__ == "__main__":
    main()