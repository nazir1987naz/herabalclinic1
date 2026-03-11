$Report = @()

$Diseases = @{
    "Thalassemia"   = "Thalassemia"
    "Infertility"   = "Infertility"
    "Kidney"        = "Kidney Diseases"
    "Female Health" = "Women's Health"
}

$Herbal = ' AND ("Herbal Medicine"[MeSH] OR "Plants, Medicinal"[MeSH])'

foreach ($key in $Diseases.Keys) {
    Write-Host "Processing $key..."
    $term = $Diseases[$key] + $Herbal
    $url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=$([uri]::EscapeDataString($term))&retmax=1&retmode=json"
    
    try {
        $res = Invoke-RestMethod -Uri $url -Method Get
        $id = $res.esearchresult.idlist[0]
        
        if ($id) {
            $fetchUrl = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=$id&retmode=xml"
            $xml = Invoke-RestMethod -Uri $fetchUrl -Method Get
            
            $title = $xml.PubmedArticleSet.PubmedArticle.MedlineCitation.Article.ArticleTitle
            $abstract = $xml.PubmedArticleSet.PubmedArticle.MedlineCitation.Article.Abstract.AbstractText
            
            if ($abstract -is [array]) { $abstract = $abstract -join " " }
            if ($null -eq $abstract) { $abstract = "N/A" }
            if ($abstract.innerText) { $abstract = $abstract.innerText -join " " }

            $Report += @{
                Disease  = $key
                PMID     = $id
                Title    = $title
                Abstract = "$abstract"
                URL      = "https://pubmed.ncbi.nlm.nih.gov/$id/"
            }
        }
    }
    catch {
        Write-Host "Error fetching $key : $_"
    }
    Start-Sleep -Seconds 1
}

$Report | ConvertTo-Json | Out-File -FilePath "c:\xampp\htdocs\herbalclinic\sample_research.json" -Encoding utf8
