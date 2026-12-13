// src/utils/roles.js
export const ROLES = { ADMIN: 'admin', TRABAJADOR: 'trabajador', CLIENTE: 'cliente' };
export const ETIQUETA_ROL = { admin: 'Administrador', trabajador: 'Trabajador', cliente: 'Cliente' };
export const rutaInicialPorRol = (rol) => ({ admin: '/admin', trabajador: '/staff' }[rol] || '/');