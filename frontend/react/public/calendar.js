// Date actuelle du calendrier (commence au 1er novembre 2025)
let currentDate = new Date(2025, 10, 1); // 10 = novembre (les mois commencent à 0)

// Noms des mois en français
const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

// Fonction pour obtenir les informations du mois
function getDaysInMonth(date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // Jour de la semaine du premier jour (0 = dimanche, 1 = lundi, etc.)
    let firstDayOfWeek = firstDay.getDay();
    // Convertir pour que lundi = 0
    firstDayOfWeek = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;
    
    const daysInMonth = lastDay.getDate();
    
    return { firstDayOfWeek, daysInMonth };
}

// Fonction pour afficher le calendrier
function renderCalendar() {
    // Afficher l'année
    document.getElementById('year').textContent = currentDate.getFullYear();
    
    // Afficher le mois
    document.getElementById('month').textContent = monthNames[currentDate.getMonth()];
    
    // Récupérer les informations du mois
    const { firstDayOfWeek, daysInMonth } = getDaysInMonth(currentDate);
    
    // Récupérer la grille du calendrier
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = ''; // Vider la grille
    
    // Ajouter les cases vides avant le premier jour
    for (let i = 0; i < firstDayOfWeek; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'aspect-square';
        calendarGrid.appendChild(emptyDiv);
    }
    
    // Ajouter les jours du mois
    for (let day = 1; day <= daysInMonth; day++) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'aspect-square border-2 border-gray-300 rounded-md flex items-center justify-center text-lg font-medium text-gray-800 hover:bg-sky-100 hover:border-sky-300 transition-all cursor-pointer';
        dayDiv.textContent = day;
        calendarGrid.appendChild(dayDiv);
    }
    
    // Gérer l'état des boutons
    updateButtons();
}

// Fonction pour mettre à jour l'état des boutons
function updateButtons() {
    const prevBtn = document.getElementById('prevMonth');
    const nextBtn = document.getElementById('nextMonth');
    
    // Désactiver le bouton précédent si on est en novembre 2025
    if (currentDate.getFullYear() === 2025 && currentDate.getMonth() === 10) {
        prevBtn.disabled = true;
    } else {
        prevBtn.disabled = false;
    }
    
    // Désactiver le bouton suivant si on est en novembre 2040
    if (currentDate.getFullYear() === 2040 && currentDate.getMonth() === 10) {
        nextBtn.disabled = true;
    } else {
        nextBtn.disabled = false;
    }
}

// Bouton mois précédent
document.getElementById('prevMonth').addEventListener('click', function() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

// Bouton mois suivant
document.getElementById('nextMonth').addEventListener('click', function() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// Bouton de déconnexion
document.getElementById('logoutBtn').addEventListener('click', function() {
    window.location.href = 'logout.html';
});

// Afficher le calendrier au chargement de la page
renderCalendar();