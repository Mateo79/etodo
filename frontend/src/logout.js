//Nettoyer le localStorage au chargement de la page
window.addEventListener('DOMContentLoaded', () => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_info');
    
    console.log('Déconnexion réussie');
});

//Bouton retour au login
document.getElementById('backToLogin').addEventListener('click', () => {
    window.location.href = 'login.html';
});