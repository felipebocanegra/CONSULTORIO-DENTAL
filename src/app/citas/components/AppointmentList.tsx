// src/app/citas/components/AppointmentList.tsx
'use client';

import React from 'react';
import { Appointment } from '@/types';

interface AppointmentListProps {
  appointments: Appointment[];
}

const AppointmentList: React.FC<AppointmentListProps> = ({ appointments }) => {
  const handleConfirm = (appointmentId: string) => {
    alert(`Confirmar cita ${appointmentId}`);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Citas Programadas</h2>
      {appointments.map(appointment => (
        <div key={appointment.id} className="border-b border-gray-200 py-4 flex justify-between items-center">
          <div>
            <p className="text-lg font-medium">{appointment.patientName} - {appointment.type}</p>
            <p className="text-gray-600">{appointment.date} a las {appointment.time}</p>
            <p className="text-sm text-gray-500">Estado: {appointment.status}</p>
          </div>
          <button
            onClick={() => handleConfirm(appointment.id)}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm"
          >
            Confirmar
          </button>
        </div>
      ))}
    </div>
  );
};

export default AppointmentList;