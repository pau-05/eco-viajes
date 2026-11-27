export interface Reserva {
  id: number;
  viajeId: number;
  viajeNombre: string; // lo guardamos para poder mostrarlo sin volver a buscar el viaje
  nombre: string;
  email: string;
  fecha: string;       // formato 'yyyy-MM-dd', es lo que devuelve <input type="date">
  personas: number;
  total: number;       // precio del viaje * número de personas
}