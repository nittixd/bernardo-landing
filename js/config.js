/* Datos que todavía pueden cambiar sin tocar el resto del código.
   agendaUrl: link de reservas de Bernardo. La agenda de citas de Google Calendar
              (calendar.google.com/calendar/appointments/...) y Calendly se embeben en la página de gracias;
              Calendly además recibe nombre, email y las tres respuestas. Otro link: botón "Elegir día y horario".
              Horario de Bernardo (26/11): lunes a viernes de 11 a 16 menos sus turnos de Crew (api/_turnos.js).
   whatsapp:  número de Bernardo con código de país, solo dígitos (ej. 5492215551234). Se usa si no hay agenda.
   detalleConsulta: la línea que va debajo de la tarjeta (duración, modalidad y qué se lleva el cliente).
              La escribe Bernardo; mientras esté vacía no se muestra.
   Los links del podcast (Spotify y Apple Podcasts) están fijos en index.html. */
window.BV = {
  agendaUrl: '',
  whatsapp: '',
  detalleConsulta: ''
};
