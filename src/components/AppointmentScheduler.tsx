// src/components/AppointmentScheduler.tsx
import React from 'react';

const AppointmentScheduler: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 bg-gray-50 rounded-lg shadow-inner">
      <div className="flex-1 bg-white p-4 rounded-lg shadow">
        <h4 className="text-xl font-semibold mb-3">Seleccionar Fecha</h4>
        <div className="grid grid-cols-7 gap-2 text-center text-sm">
          {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
            <div key={day} className="font-bold text-gray-600">{day}</div>
          ))}
          {[...Array(30)].map((_, i) => (
            <div key={i} className={`p-2 rounded-full cursor-pointer ${i === 17 ? 'bg-blue-200 text-blue-800' : 'hover:bg-gray-100'}`}>
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 bg-white p-4 rounded-lg shadow">
        <h4 className="text-xl font-semibold mb-3">Horarios Disponibles</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00'].map(time => (
            <button
              key={time}
              className="bg-blue-100 text-blue-700 px-3 py-2 rounded-md hover:bg-blue-200 text-sm"
            >
              {time}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-gray-500">
          El manejo manual de la agenda en "Sonrisa Vital" es propenso a errores humanos.
          Este componente facilitará la selección de horarios.
        </p>
      </div>
    </div>
  );
};

export default AppointmentScheduler;