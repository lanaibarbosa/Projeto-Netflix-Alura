// Script para alternar entre dark e light mode
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Verifica se há preferência salva no localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light-mode') {
        body.classList.add('light-mode');
        themeToggle.checked = true;
    }

    themeToggle.addEventListener('change', () => {
        if (themeToggle.checked) {
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light-mode');
        } else {
            body.classList.remove('light-mode');
            localStorage.setItem('theme', '');
        }
    });

    // Salvar perfil ativo no localStorage ao clicar
    const profileLinks = document.querySelectorAll('.profile a');
    profileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const name = e.currentTarget.dataset.name;
            const img = e.currentTarget.dataset.img;
            localStorage.setItem('activeProfile', JSON.stringify({ name, img }));
        });
    });
});
