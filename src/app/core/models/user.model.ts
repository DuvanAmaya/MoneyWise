export interface User {
  nombre: string;
  email: string;
  password?: string; // Opcional por seguridad al pasarlo en la app
}