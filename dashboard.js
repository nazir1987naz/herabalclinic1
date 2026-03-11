document.addEventListener('DOMContentLoaded', () => {
    const diseaseCardsGrid = document.querySelector('.disease-cards');
    const statsValues = document.querySelectorAll('.stat-value');
    const searchInput = document.getElementById('global-search');
    const searchBtn = document.querySelector('.search-btn');

    let allResearchData = [];

    fetch('research_data.json')
        .then(response => response.json())
        .then(data => {
            allResearchData = data;
            // Update Stats
            if (statsValues[0]) statsValues[0].textContent = data.length + '+';

            // Render Priority Cards (Grouped by Disease)
            renderPriorityModules(data);

            // Handle URL Parameters (from Extension)
            const urlParams = new URLSearchParams(window.location.search);
            const searchParam = urlParams.get('search');
            const filterParam = urlParams.get('filter');

            if (searchParam) {
                searchInput.value = searchParam;
                searchBtn.click();
            } else if (filterParam) {
                window.filterByDisease(filterParam);
            }

            console.log('Research data loaded successfully:', data.length, 'articles found.');
        })
        .catch(err => console.error('Error loading research data:', err));

    // Search Logic
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.toLowerCase();
            if (query.trim() === "") return;

            const filtered = allResearchData.filter(item =>
                item.Title.toLowerCase().includes(query) ||
                item.Abstract.toLowerCase().includes(query) ||
                item.Disease.toLowerCase().includes(query)
            );

            renderResults(filtered, `Search Results for: "${query}"`);
        });
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchBtn.click();
        });
    }

    window.filterByDisease = function (diseaseName) {
        const filtered = allResearchData.filter(item => item.Disease === diseaseName);
        renderResults(filtered, `${diseaseName} - Clinical Research`);
    };

    window.closeSearch = function () {
        document.getElementById('search-results-section').classList.add('hidden');
    };

    function renderResults(articles, title) {
        const section = document.getElementById('search-results-section');
        const container = document.getElementById('results-container');
        const titleEl = document.getElementById('search-title');

        if (!section || !container) return;

        titleEl.innerText = title;
        section.classList.remove('hidden');
        section.scrollIntoView({ behavior: 'smooth' });

        if (articles.length === 0) {
            container.innerHTML = `<p style="padding: 2rem; color: var(--text-secondary);">No research found for this query. Try names of herbs like 'Terminalia' or diseases like 'Thalassemia'.</p>`;
            return;
        }

        container.innerHTML = articles.map(item => `
            <div class="research-item">
                <div class="item-meta">
                    <span class="item-disease">${item.Disease}</span>
                    <span class="item-expert">Expert Review: Hakeem Nazir Ahmad</span>
                </div>
                <h4>${item.Title}</h4>
                <p>${item.Abstract.substring(0, 300)}...</p>
                <div style="display:flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                    <a href="${item.URL}" target="_blank" class="pubmed-link">Source: PubMed Original</a>
                    <button class="card-btn" style="width: auto; padding: 5px 15px;" onclick="showTranslation('${item.PMID}')">Namuna AI Urdu</button>
                </div>
            </div>
        `).join('');
    }

    function renderPriorityModules(data) {
        const modules = ['Thalassemia', 'Infertility', 'Kidney', 'Ashwagandha', 'Shatavari', 'Kalonji'];
        modules.forEach(moduleName => {
            const count = data.filter(item => item.Disease === moduleName).length;
            const index = modules.indexOf(moduleName) + 1;
            const card = document.querySelector(`.disease-card:nth-child(${index})`);
            if (card) {
                const btn = card.querySelector('.card-btn');
                btn.textContent = `Explore ${count} Studies`;

                if (!card.querySelector('.expert-badge')) {
                    const badge = document.createElement('div');
                    badge.className = 'expert-badge';
                    badge.innerText = 'Reviewed by H. Nazir Ahmad';
                    card.prepend(badge);
                }
            }
        });
    }
});

function showTranslation(pmid) {
    const translationArea = document.querySelector('.translation-overlay');
    if (!translationArea) return;

    fetch('translated_research.json')
        .then(res => res.json())
        .then(translations => {
            const entry = translations.find(t => t.PMID === pmid);
            if (entry) {
                translationArea.innerHTML = `
                    <div class="translation-content" style="font-family: var(--font-urdu); background: #0f172a; padding: 2rem; border-radius: 20px; border: 1px solid #10b981; max-width: 600px; margin: 10% auto; position: relative;">
                        <button onclick="document.querySelector('.translation-overlay').classList.remove('visible')" style="position: absolute; right: 15px; top: 15px; background: transparent; color: white; border: none; cursor: pointer;">✕</button>
                        <h3 style="color: #10b981;">فوری طبی خلاصہ (AI-Urdu)</h3>
                        <p class="urdu-text" style="direction: rtl;">${entry.Translation}</p>
                        <div class="hikmat-analysis" style="direction: rtl;">
                            <strong>تحقیقی تجزیہ:</strong> ${entry.Analysis}
                        </div>
                        <div style="margin-top: 1rem; font-size: 0.8rem; color: #94a3b8;">Expert: Hakeem Nazir Ahmad</div>
                    </div>
                `;
                translationArea.classList.add('visible');
            } else {
                alert('Urdu translation for this article is being processed. (Simulation available for Thalassemia & Infertility samples)');
            }
        });
}
