// Script para exibir perfil ativo no catálogo
document.addEventListener('DOMContentLoaded', () => {
    const activeProfileDiv = document.getElementById('active-profile');
    const activeProfile = JSON.parse(localStorage.getItem('activeProfile'));

    if (activeProfile) {
        activeProfileDiv.innerHTML = `
            <img src="${activeProfile.img}" alt="Perfil ativo" style="width: 50px; height: 50px; border-radius: 50%;">
            <p>${activeProfile.name}</p>
        `;
    } else {
        activeProfileDiv.innerHTML = '<p>Nenhum perfil selecionado</p>';
    }
});