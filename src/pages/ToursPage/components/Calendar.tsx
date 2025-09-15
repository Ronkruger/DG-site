import React, { type JSX } from 'react';

// Define the props for our Calendar component
interface CalendarProps {
  currentDate: Date;
  onDateChange: (newDate: Date) => void;
  onClose: () => void;
}

// A helper to get the number of days in a month
const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};

// A helper to get the first day of the month (0 = Sunday, 6 = Saturday)
const getFirstDayOfMonth = (year: number, month: number): number => {
  return new Date(year, month, 1).getDay();
};

const Calendar: React.FC<CalendarProps> = ({ currentDate, onDateChange, onClose }) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  // Generate the calendar days
  const renderCalendarDays = () => {
    const days: JSX.Element[] = [];
    const today = new Date();

    // Add empty cells for the leading days of the week
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2"></div>);
    }

    // Add the days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
      const isSelected = day === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear();
      
      const dayClass = `
        p-2 text-center rounded-full cursor-pointer transition-colors duration-200
        ${isToday ? 'bg-blue-500 text-white font-bold' : ''}
        ${!isToday && isSelected ? 'bg-gray-200 font-semibold' : ''}
        ${!isToday && !isSelected ? 'hover:bg-gray-100' : ''}
      `;

      days.push(
        <div 
          key={day} 
          className={dayClass}
          onClick={() => {
            onDateChange(new Date(year, month, day));
            onClose(); // Close the calendar after selecting a date
          }}
        >
          {day}
        </div>
      );
    }
    return days;
  };

  const goToPreviousMonth = () => {
    onDateChange(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    onDateChange(new Date(year, month + 1, 1));
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={goToPreviousMonth}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="text-xl font-bold text-gray-800">
          {monthNames[month]} {year}
        </div>
        <button 
          onClick={goToNextMonth}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Weekday labels */}
      <div className="grid grid-cols-7 text-center text-sm font-semibold text-gray-500 mb-2">
        {dayNames.map((day, index) => (
          <div key={index} className="p-2">{day}</div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {renderCalendarDays()}
      </div>

      {/* Selected Date Indicator */}
      <div className="text-center text-gray-600 mt-6 pt-4 border-t border-gray-200">
        Selected Date: <span className="font-semibold">{currentDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
      </div>
    </div>
  );
};

export default Calendar;
