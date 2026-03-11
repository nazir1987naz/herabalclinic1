import requests
import xml.etree.ElementTree as ET
import json
import time

# PubMed E-utilities base URL
ESEARCH_URL = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi"
EFETCH_URL = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi"

# Diseases and their specialized query fragments
DISEASES = {
    "Thalassemia": "Thalassemia[MeSH] OR Thalassemia[tiab]",
    "Infertility": "Infertility[MeSH] OR Infertility[tiab] OR Male Infertility[tiab] OR Female Infertility[tiab]",
    "Kidney": "Kidney Diseases[MeSH] OR Renal[tiab] OR Kidney[tiab]",
    "Female Health": "Women's Health[MeSH] OR Pregnancy[tiab] OR Menstruation[tiab]"
}

# Herbal/Traditional Medicine filter
HERBAL_FILTER = ' AND ("Herbal Medicine"[MeSH] OR "Phytotherapy"[MeSH] OR "Medicine, Traditional"[MeSH] OR "Plants, Medicinal"[MeSH] OR "Herbal"[tiab])'

def fetch_pmids(disease_query, retmax=5):
    full_query = f"({disease_query}){HERBAL_FILTER}"
    params = {
        "db": "pubmed",
        "term": full_query,
        "retmax": retmax,
        "retmode": "json"
    }
    response = requests.get(ESEARCH_URL, params=params)
    if response.status_code == 200:
        return response.json().get("esearchresult", {}).get("idlist", [])
    return []

def fetch_details(pmid_list):
    if not pmid_list:
        return []
    
    params = {
        "db": "pubmed",
        "id": ",".join(pmid_list),
        "retmode": "xml"
    }
    response = requests.get(EFETCH_URL, params=params)
    results = []
    
    if response.status_code == 200:
        root = ET.fromstring(response.content)
        for article in root.findall(".//PubmedArticle"):
            pmid = article.find(".//PMID").text
            title = article.find(".//ArticleTitle").text
            abstract_node = article.find(".//AbstractText")
            abstract = abstract_node.text if abstract_node is not None else "No abstract available."
            
            results.append({
                "pmid": pmid,
                "title": title,
                "abstract": abstract,
                "url": f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/"
            })
    return results

def get_sample_data():
    sample_report = {}
    for disease_name, query in DISEASES.items():
        print(f"Fetching data for: {disease_name}")
        ids = fetch_pmids(query, retmax=2) # 2 samples per disease
        details = fetch_details(ids)
        sample_report[disease_name] = details
        time.sleep(1) # Be polite to NCBI API
        
    return sample_report

if __name__ == "__main__":
    report = get_sample_data()
    with open("sample_research.json", "w") as f:
        json.dump(report, f, indent=4)
    print("Sample report generated: sample_research.json")
