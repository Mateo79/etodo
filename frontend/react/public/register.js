// Gestion du bouton d'inscription
document.getElementById('registerBtn').addEventListener('click', function() {
    const username = document.getElementById('username').value;
    const userType = document.getElementById('userType').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('password').value;
    
    // Vérification des champs
    if (!username || !userType || !email || !phone || !password) {
        alert('Veuillez remplir tous les champs');
        return;
    }
    
    // Vérification du type d'utilisation
    if (userType === '') {
        alert("Veuillez sélectionner un type d'utilisation");
        return;
    }
    
    // Simulation d'inscription réussie
    alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
    
    // Redirection vers la page de login
    window.location.href = 'login.html';
});

// Bouton pour retourner au login
document.getElementById('goToLogin').addEventListener('click', function() {
    window.location.href = 'login.html';
});