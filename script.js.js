// Sayfaya Bilim İnsanlarını Yükleme
function loadScientists(scientistsArray = scientists) {
    const grid = document.getElementById('scientistsGrid');
    grid.innerHTML = '';

    if (scientistsArray.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">Arama sonucuna göre bilim insanı bulunamadı.</p>';
        return;
    }

    scientistsArray.forEach(scientist => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-image">${scientist.emoji}</div>
            <div class="card-content">
                <h3>${scientist.name}</h3>
                <p><strong>${scientist.shortBio}</strong></p>
                <p>${scientist.birth} - ${scientist.death}</p>
                <div>
                    ${scientist.fields.map(field => `<span class="card-field">${field}</span>`).join('')}
                </div>
                <a href="#" class="card-link" onclick="openModal(event, ${scientist.id})">Detayları Gör →</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Modal Açma
function openModal(event, scientistId) {
    event.preventDefault();
    const scientist = scientists.find(s => s.id === scientistId);
    if (!scientist) return;

    const modal = document.getElementById('modal');
    const modalContent = modal.querySelector('.modal-content');

    modalContent.innerHTML = `
        <span class="close" onclick="closeModal()">&times;</span>
        <div class="modal-header">
            <h2>${scientist.name}</h2>
            <p class="birth-death">${scientist.birth} - ${scientist.death}</p>
            <div>
                ${scientist.fields.map(field => `<span class="field-badge">${field}</span>`).join('')}
            </div>
        </div>
        <div>
            <h3 style="text-align: center; font-size: 60px; margin: 20px 0;">${scientist.emoji}</h3>
            <p class="section-title">📖 Kısa Özet</p>
            <p><strong>${scientist.shortBio}</strong></p>
            <p class="section-title">📚 Biyografi</p>
            <p>${scientist.biography}</p>
            <p class="section-title">✨ Mirası</p>
            <p>Bu bilim insanının çalışmaları, Türk-İslam medeniyetinin altın çağının ürünü olup, günümüz bilim ve teknolojisinin gelişmesinde önemli bir temel oluşturmuştur.</p>
        </div>
    `;

    modal.style.display = 'block';
}

// Modal Kapatma
function closeModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

// Arama Fonksiyonu
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        searchInput.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            const filtered = scientists.filter(scientist => 
                scientist.name.toLowerCase().includes(searchTerm) ||
                scientist.shortBio.toLowerCase().includes(searchTerm) ||
                scientist.fields.some(field => field.toLowerCase().includes(searchTerm))
            );
            loadScientists(filtered);
        });
    }

    // İlk Yükleme
    loadScientists();
});

// Modal Dışına Tıklama
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}