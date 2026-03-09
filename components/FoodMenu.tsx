import React, { useState, useEffect } from 'react';
import { MESS_MENU, WEEK_DAYS } from '../constants';
import { MealType, MenuItem } from '../types';
import { Utensils, Coffee, Sun, Moon, Clock } from 'lucide-react';

const FoodMenu: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<string>('');
  
  // Set current day on mount
  useEffect(() => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const dayExists = WEEK_DAYS.find(d => d.toLowerCase() === today.toLowerCase());
    setSelectedDay(dayExists || 'Monday');
  }, []);

  const currentMenu: MenuItem | undefined = MESS_MENU.find(
    (m) => m.day.toLowerCase() === selectedDay.toLowerCase()
  );

  const getMealIcon = (type: MealType) => {
    switch (type) {
      case MealType.BREAKFAST: return <Coffee className="text-orange-500" size={20} />;
      case MealType.LUNCH: return <Sun className="text-yellow-500" size={20} />;
      case MealType.SNACKS: return <Clock className="text-blue-400" size={20} />;
      case MealType.DINNER: return <Moon className="text-indigo-500" size={20} />;
      default: return <Utensils size={20} />;
    }
  };

  const getMealTime = (type: MealType) => {
    switch (type) {
      case MealType.BREAKFAST: return "07:30 AM - 09:00 AM";
      case MealType.LUNCH: return "12:30 PM - 02:00 PM";
      case MealType.SNACKS: return "04:30 PM - 05:30 PM";
      case MealType.DINNER: return "07:30 PM - 09:00 PM";
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Day Selector */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex overflow-x-auto no-scrollbar p-2 gap-2">
          {WEEK_DAYS.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                selectedDay === day
                  ? 'bg-vignan-blue text-white shadow-md'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Content */}
      <div className="p-4 space-y-4 animate-in slide-in-from-bottom duration-500 pb-20">
        {currentMenu ? (
          Object.values(MealType).map((mealType) => (
            <div key={mealType} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 p-3 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-2 font-bold text-gray-800">
                    {getMealIcon(mealType)}
                    <span>{mealType}</span>
                </div>
                <span className="text-[10px] font-medium bg-white px-2 py-1 rounded-md border border-gray-200 text-gray-500">
                    {getMealTime(mealType)}
                </span>
              </div>
              <div className="p-4">
                 <ul className="flex flex-wrap gap-2">
                    {currentMenu.meals[mealType].map((item, index) => (
                        <li key={index} className="bg-blue-50 text-blue-900 text-sm px-3 py-1.5 rounded-lg border border-blue-100">
                            {item}
                        </li>
                    ))}
                 </ul>
              </div>
            </div>
          ))
        ) : (
            <div className="text-center p-10 text-gray-400">
                Menu not available for this day.
            </div>
        )}
        
        <div className="mt-6 text-center">
            <button className="text-xs text-vignan-light underline hover:text-vignan-blue">
                Report a discrepancy in the menu
            </button>
        </div>
      </div>
    </div>
  );
};

export default FoodMenu;