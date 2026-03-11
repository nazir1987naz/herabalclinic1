$Report = @()

$Diseases = @{
    "Thalassemia"    = "Thalassemia"
    "Infertility"    = "Infertility"
    "Kidney"         = "Kidney Diseases"
    "Female Health"  = "Women's Health"
    "Diabetes"       = "Diabetes Mellitus"
    "Liver Health"   = "Liver Diseases"
    "Skin Disorders" = "Skin Diseases"
    "Respiratory"    = "Asthma"
    "Ashwagandha"    = "Withania somnifera"
    "Shatavari"      = "Asparagus racemosus"
    "Kalonji"        = "Nigella sativa"
}

$Herbal = ' AND ("Herbal Medicine"[MeSH] OR "Plants, Medicinal"[MeSH])'

foreach ($key in $Diseases.Keys) {
    Write-Host "Processing $key..."
    $term = $Diseases[$key] + $Herbal
    $url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=$([uri]::EscapeDataString($term))&retmax=3&retmode=json"
    
    try {
        $res = Invoke-RestMethod -Uri $url -Method Get
        $idList = $res.esearchresult.idlist
        
        foreach ($id in $idList) {
            $fetchUrl = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=$id&retmode=xml"
            $xml = Invoke-RestMethod -Uri $fetchUrl -Method Get
            
            $article = $xml.PubmedArticleSet.PubmedArticle
            $title = $article.MedlineCitation.Article.ArticleTitle
            $abstract = $article.MedlineCitation.Article.Abstract.AbstractText
            
            if ($abstract -is [array]) { $abstract = $abstract -join " " }
            if ($null -eq $abstract) { $abstract = "No abstract available." }
            if ($abstract.innerText) { $abstract = $abstract.innerText -join " " }

            $Report += @{
                Disease  = $key
                PMID     = $id
                Title    = $title
                Abstract = "$abstract"
                URL      = "https://pubmed.ncbi.nlm.nih.gov/$id/"
            }
            Start-Sleep -Milliseconds 500
        }
    }
    catch {
        Write-Host "Error fetching $key : $_"
    }
    Start-Sleep -Seconds 1
}

$Report | ConvertTo-Json | Out-File -FilePath "c:\xampp\htdocs\herbalclinic\research_data.json" -Encoding utf8
Write-Host "Research data expanded: c:\xampp\htdocs\herbalclinic\research_data.json"
