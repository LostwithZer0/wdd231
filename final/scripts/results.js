const params = new URLSearchParams(window.location.search);
const results = document.querySelector('#results');
const fields = { name: 'Name', email: 'Email', category: 'Category', tip: 'Survival tip' };
Object.entries(fields).forEach(([key, label]) => {
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = label;
    value.textContent = params.get(key) || 'Not provided';
    results.append(term, value);
});
