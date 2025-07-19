// src/app/citas/page.tsx
import { Appointment } from '@/types';
import AppointmentList from './components/AppointmentList';

interface ServerResponse<T> {
  data?: T;
  error?: string;
}

async function fetchAppointmentsFromServer(): Promise<ServerResponse<Appointment[]>> {
  'use server';

  await new Promise(resolve => setTimeout(resolve, 1000));

  const mockAppointments: Appointment[] = [
    { id: '1', patientId: 'p1', patientName: 'Juan Pérez', date: '2025-07-20', time: '10:00', type: 'limpieza', status: 'scheduled' },
    { id: '2', patientId: 'p2', patientName: 'Ana Gómez', date: '2025-07-20', time: '11:30', type: 'revision', status: 'confirmed' },
    { id: '3', patientId: 'p3', patientName: 'Carlos Ruiz', date: '2025-07-21', time: '09:00', type: 'empaste', status: 'scheduled' },
  ];

  return { data: mockAppointments };
}

export default async function CitasPage() {
  const { data: appointments, error } = await fetchAppointmentsFromServer();

  if (error) {
    return <p className="text-center text-red-500 mt-10">Error al cargar citas: {error}</p>;
  }

  return (
    <section className="container mx-auto p-6" aria-labelledby="appointments-heading">
      <h1 id="appointments-heading" className="text-3xl font-bold text-gray-800 mb-6">
        Gestión de Citas
      </h1>
      <p className="text-gray-700 mb-8">
        Aquí podrás ver, programar y gestionar todas las citas de manera eficiente,
        evitando el manejo manual y los errores asociados.
      </p>
      {appointments && appointments.length > 0 ? (
        <AppointmentList appointments={appointments} />
      ) : (
        <p className="text-center text-gray-600">No hay citas programadas.</p>
      )}
    </section>
  );
}