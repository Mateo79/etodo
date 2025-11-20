import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 10, 1)); // Nov 2025
  const navigate = useNavigate();

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    let firstDayOfWeek = firstDay.getDay();
    firstDayOfWeek = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;
    
    const daysInMonth = lastDay.getDate();
    
    return { firstDayOfWeek, daysInMonth };
  };

  const { firstDayOfWeek, daysInMonth } = getDaysInMonth(currentDate);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background blur image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/corse.png')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          filter: "blur(8px)",
        }}
      ></div>
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col bg-white/80">
        <header className="bg-white border-b-2 border-gray-200 p-8 text-center">
          <h1 className="text-4xl font-semibold text-gray-800">📅 E-Todo Calendar 📅</h1>
        </header>

        <main className="flex-1 flex justify-center items-center p-8">
          <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-4xl border border-gray-300">
            
            {/* Year */}
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">{currentDate.getFullYear()}</h2>
            </div>

            {/* Month navigation */}
            <div className="flex items-center justify-center gap-8 mb-6">
              <button
                onClick={() => {
                  const newDate = new Date(currentDate);
                  newDate.setMonth(newDate.getMonth() - 1);
                  setCurrentDate(newDate);
                }}
                disabled={currentDate.getFullYear() === 2025 && currentDate.getMonth() === 10}
                className="p-2 rounded-md border-2 border-gray-800 hover:bg-sky-300 hover:border-sky-300 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6"/>
                </svg>
              </button>
              
              <h3 className="text-2xl font-semibold text-gray-800 min-w-[150px] text-center">
                {monthNames[currentDate.getMonth()]}
              </h3>
              
              <button
                onClick={() => {
                  const newDate = new Date(currentDate);
                  newDate.setMonth(newDate.getMonth() + 1);
                  setCurrentDate(newDate);
                }}
                className="p-2 rounded-md border-2 border-gray-800 hover:bg-sky-300 hover:border-sky-300 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </button>
            </div>

            {/* Week days */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => (
                <div key={day} className="text-center font-semibold text-gray-700 p-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-2">
              {/* Empty cells before first day */}
              {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square"></div>
              ))}
              
              {/* Days of the month */}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => (
                <div
                  key={day}
                  className="aspect-square border-2 border-gray-300 rounded-md flex items-center justify-center text-lg font-medium text-gray-800 hover:bg-sky-100 hover:border-sky-300 transition-all cursor-pointer"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Logout button */}
            <div className="mt-8 text-center">
              <button
                onClick={() => navigate("/logout")}
                className="px-8 py-3 bg-white text-gray-800 border-2 border-gray-800 rounded-md text-base font-semibold transition-all hover:bg-sky-300 hover:text-white hover:border-sky-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0"
              >
                Se déconnecter
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Calendar;