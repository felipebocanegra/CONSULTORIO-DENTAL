// src/app/page.tsx
import Head from 'next/head';
import AppointmentScheduler from '@/components/AppointmentScheduler';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Sonrisa Vital - Consultorio Dental</title>
        <meta name="description" content="Gestión de citas y expedientes para el Consultorio Dental Sonrisa Vital." />
      </Head>

      <header className="bg-blue-600 text-white p-4 shadow-md" role="banner">
        <nav className="container mx-auto flex justify-between items-center" aria-label="Navegación principal">
          <a href="/" className="text-2xl font-bold">🦷 Sonrisa Vital</a>
          <ul className="flex space-x-4">
            <li><a href="/citas" className="hover:text-blue-200">Citas</a></li>
            <li><a href="/pacientes" className="hover:text-blue-200">Pacientes</a></li>
            <li><a href="/reportes" className="hover:text-blue-200">Reportes</a></li>
            <li><a href="/ajustes" className="hover:text-blue-200">Ajustes</a></li>
          </ul>
        </nav>
      </header>

      <main className="container mx-auto p-6 mt-8" role="main">
        <section className="text-center mb-10" aria-labelledby="section-welcome">
          <h1 id="section-welcome" className="text-4xl font-extrabold text-gray-800 mb-4">
            Bienvenido al Sistema de Gestión de Sonrisa Vital
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Optimiza la administración de citas y expedientes para un servicio dental eficiente y sin errores.
            Actualmente, el manejo manual de la agenda en "Sonrisa Vital" es propenso a errores humanos, como el empalme de citas o la dificultad para encontrar rápidamente huecos disponibles. Este sistema busca solucionar esos problemas.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-8" aria-labelledby="section-features">
          <h2 id="section-features" className="sr-only">Funcionalidades principales</h2>
          <article className="bg-white p-6 rounded-lg shadow-lg" role="article" aria-label="Gestión de Citas">
            <h3 className="text-2xl font-semibold text-blue-700 mb-3">📅 Gestión de Citas</h3>
            <p className="text-gray-700">
              Administra fácilmente la agenda, programa nuevas citas, reprograma o cancela, todo de forma digital.
              Se busca reemplazar la agenda física y hojas de cálculo básicas.
            </p>
            <AppointmentScheduler />
            <button className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" aria-label="Ir a la sección de citas">
              Ver Citas
            </button>
          </article>

          <article className="bg-white p-6 rounded-lg shadow-lg" role="article" aria-label="Expedientes de Pacientes">
            <h3 className="text-2xl font-semibold text-green-700 mb-3">📂 Expedientes de Pacientes</h3>
            <p className="text-gray-700">
              Acceso rápido a historiales clínicos completos, tratamientos anteriores y notas del paciente,
              evitando la búsqueda manual en carpetas físicas.
            </p>
            <button className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" aria-label="Ir a la sección de pacientes">
              Ver Pacientes
            </button>
          </article>
        </section>
      </main>

      <footer className="bg-gray-800 text-white p-4 mt-10 text-center" role="contentinfo">
        <p>&copy; {new Date().getFullYear()} Consultorio Dental Sonrisa Vital. Todos los derechos reservados.</p>
        <address className="not-italic text-sm mt-2">
          Desarrollado por Felipe Bocanegra Montes, estudiante de Ingeniería Web.
        </address>
      </footer>
    </>
  );
}