const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
});
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#modified').textContent = `Last modified: ${document.lastModified}`;
