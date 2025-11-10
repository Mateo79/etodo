// Gestion du formulaire d'inscription
document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const userType = document.getElementById('userType').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('registerPassword').value;
    
    // Validation basique
    if (!userType) {
        alert('Veuillez sélectionner un type d\'utilisation');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/api/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username,
                userType,
                email,
                phone,
                password
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
            window.location.href = 'login.html';
        } else {
            alert('Erreur : ' + (data.message || 'Inscription échouée'));
        }
    } catch (error) {
        console.error('Erreur d\'inscription:', error);
        alert('Erreur de connexion au serveur');
    }
});

document.getElementById('goToLogin').addEventListener('click', () => {
    window.location.href = 'login.html';
});