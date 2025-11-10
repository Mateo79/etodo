//Gestion du formulaire de login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch(`${API_URL}/api/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Stocker le token JWT
            localStorage.setItem('jwt_token', data.token);
            localStorage.setItem('user_info', JSON.stringify(data.user));
            
            // Redirection vers la page principale (à créer)
            alert('Connexion réussie !');
        } else {
            alert('Erreur : ' + (data.message || 'Email ou mot de passe incorrect'));
        }
    } catch (error) {
        console.error('Erreur de connexion:', error);
        alert('Erreur de connexion au serveur');
    }
});

// Bouton "Pas encore de compte ?"
document.getElementById('goToRegister').addEventListener('click', () => {
    window.location.href = 'register.html';
});

// Vérifier si l'utilisateur est déjà connecté
window.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('jwt_token');
