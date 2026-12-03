// src/services/auth.js
import { apiClient } from './apiClient';
import { API_BASE_URL } from "../config/appConfig";

export const authService = {
  login: async (username, password) => {
    try {
      const respuesta = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          Correo: username, 
          Contrasena: password 
        })
      });

      if (!respuesta.ok) throw new Error("Credenciales incorrectas");
      
      const data = await respuesta.json();
      
      localStorage.setItem("token", data.token);
      localStorage.setItem("user_name", data.user.Nombre); 
      localStorage.setItem("user_role", data.user.Rol); 
      
      return data;
    } catch (error) {
      console.error("Error en authService.login:", error);
      throw error;
    }
  },

  logout: () => {
    localStorage.clear();
  },

  subirFotoPerfil: async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return await apiClient('/usuarios/perfil/foto', { body: formData });
  },

  subirFotoPortada: async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return await apiClient('/usuarios/perfil/banner', { body: formData });
  }
};