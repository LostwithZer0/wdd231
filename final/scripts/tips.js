import { getFavorites, saveFavorites } from './storage.js';
const container = document.querySelector('#tips');
const filter = document.querySelector('#favorites-only');
const status = document.querySelector('#status');
const dialog = document.querySelector('#details');
let favorites = getFavorites();
let tips = [];
async function loadTips() {
    try {
        const response = await fetch('data/tips.json');
        if (!response.ok) throw new Error('Unable to load tips');
        tips = await response.json();
        renderTips();
    } catch (error) {
        status.textContent = 'Survival tips could not be loaded.';
        console.error(error);
    }
}
function renderTips() {
    const visible = filter.checked ? tips.filter(tip => favorites.includes(tip.id)) : tips;
    status.textContent = `${visible.length} tips displayed`;
    container.innerHTML = visible.map(tip => `
        <article>
            <h2>${tip.title}</h2>
            <p><strong>Category:</strong> ${tip.category}</p>
            <p><strong>Difficulty:</strong> ${tip.difficulty}</p>
            <p>${tip.summary}</p>
            <div class="actions">
                <button data-detail="${tip.id}" aria-label="Details for ${tip.title}">Details</button>
                <button data-favorite="${tip.id}" aria-pressed="${favorites.includes(tip.id)}" aria-label="Favorite ${tip.title}">${favorites.includes(tip.id) ? 'Saved' : 'Save'}</button>
            </div>
        </article>`).join('');
}
container.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.detail) {
        const tip = tips.find(item => item.id === Number(button.dataset.detail));
        document.querySelector('#detail-title').textContent = tip.title;
        document.querySelector('#detail-text').textContent = tip.details;
        dialog.showModal();
    } else if (button.dataset.favorite) {
        const id = Number(button.dataset.favorite);
        favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
        try { saveFavorites(favorites); } catch { console.warn('Storage unavailable'); }
        renderTips();
        const next = container.querySelector(`[data-favorite="${id}"]`);
        if (next) next.focus();
        else filter.focus();
    }
});
filter.addEventListener('change', renderTips);
loadTips();
