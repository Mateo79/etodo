// Gestion du bouton de connexion
document.getElementById('loginBtn').addEventListener('click', function() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Vérification des champs
    if (!email || !password) {
        alert('Veuillez remplir tous les champs');
        return;
    }
    
    // Simulation de connexion réussie
    alert('Connexion réussie !');
    
    window.location.href = 'calendar.html';
});

document.getElementById('goToRegister').addEventListener('click', function() {
    window.location.href = 'register.html';
});