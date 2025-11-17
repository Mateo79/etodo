// Date du calendar
let currentDate = new Date(2025, 10, 1); // 10 = novembre

const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

//obtenir les informations du mois
function getDaysInMonth(date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // dimanche = 0, lundi = 1
    let firstDayOfWeek = firstDay.getDay();
    // lundi = 0
    firstDayOfWeek = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;
    
    const daysInMonth = lastDay.getDate();
    
    return { firstDayOfWeek, daysInMonth };
}

// afficher calendar
function renderCalendar() {
    document.getElementById('year').textContent = currentDate.getFullYear();
    
    document.getElementById('month').textContent = monthNames[currentDate.getMonth()];
    
    const { firstDayOfWeek, daysInMonth } = getDaysInMonth(currentDate);
    
    // Récupérer la grille du calendrier
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = ''; // Vider la grille
    
    // Ajouter les case avant le first day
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
    
    updateButtons();
}

function updateButtons() {
    const prevBtn = document.getElementById('prevMonth');
    const nextBtn = document.getElementById('nextMonth');
    
    // Désactiver le bouton précédent si on est en novembre 2025
    if (currentDate.getFullYear() === 2025 && currentDate.getMonth() === 10) {
        prevBtn.disabled = true;
    } else {
        prevBtn.disabled = false;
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
renderCalendar();