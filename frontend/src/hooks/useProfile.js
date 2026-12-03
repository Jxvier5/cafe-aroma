// src/hooks/useProfile.js
import { useState, useEffect, useRef } from 'react';
import { authService } from '../services/auth';
import { obtenerPerfil, actualizarPerfil, formatearUrlImagen } from '../services/perfil';

export function useProfile(onProfileUpdated) {
  const [profile, setProfile] = useState({ nombre: '', email: '', telefono: '' });
  const [fotoUrl, setFotoUrl] = useState('');
  const [portadaUrl, setPortadaUrl] = useState('');

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [subiendoFoto, setSubiendoFoto] = useState(false);
  const [subiendoPortada, setSubiendoPortada] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fileInputFotoRef = useRef(null);
  const fileInputPortadaRef = useRef(null);

  useEffect(() => {
    let cancelado = false;

    const cargarData = async () => {
      try {
        const data = await obtenerPerfil();
        if (cancelado) return;

        setProfile({
          nombre: data.Nombre || data.nombre || '',
          email: data.Correo || data.correo || '',
          telefono: data.Telefono || data.telefono || '',
        });

        const rawFoto = data.Foto_Perfil || data.FotoUrl || data.foto_url || data.foto || '';
        setFotoUrl(formatearUrlImagen(rawFoto));

        const rawPortada = data.Banner_Perfil || data.banner_perfil || data.Portada || '';
        setPortadaUrl(formatearUrlImagen(rawPortada));
      } catch (err) {
        console.error("Error al cargar perfil:", err);
      } finally {
        if (!cancelado) setCargando(false);
      }
    };

    cargarData();
    return () => { cancelado = true; };
  }, []);

  const handleFieldChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleFileFotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    setSubiendoFoto(true);
    try {
      const data = await authService.subirFotoPerfil(file);
      const rawUrl = data?.Foto_Perfil || data?.foto_url || data?.FotoUrl || data?.url || data?.path || (typeof data === 'string' ? data : '');
      if (rawUrl) {
        setFotoUrl(formatearUrlImagen(rawUrl));
        if (onProfileUpdated) onProfileUpdated();
        alert("¡Foto de perfil actualizada con éxito!");
      }
    } catch (err) {
      alert(err.message || "No se pudo subir la foto de perfil.");
    } finally {
      setSubiendoFoto(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleFilePortadaChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    setSubiendoPortada(true);
    try {
      const data = await authService.subirFotoPortada(file);
      let rawUrl = data?.Banner_Perfil || data?.banner_perfil || data?.banner_url || data?.banner || (typeof data === 'string' ? data : '');

      if (rawUrl) {
        setPortadaUrl(formatearUrlImagen(rawUrl));
        alert("¡Foto de portada actualizada con éxito!");
      }
    } catch (err) {
      alert(err.message || "No se pudo subir la foto de portada.");
    } finally {
      setSubiendoPortada(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    try {
      await actualizarPerfil(profile);
    if (profile.nombre) {
      localStorage.setItem("user_name", profile.nombre);
    }

    window.dispatchEvent(new Event('userUpdated'));
      if (onProfileUpdated) onProfileUpdated();
      alert("¡Perfil actualizado con éxito!");
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      setGuardando(false);
    }
  };

  return {
    state: {
      profile,
      fotoUrl,
      portadaUrl,
      cargando,
      guardando,
      subiendoFoto,
      subiendoPortada,
      isModalOpen,
      fileInputFotoRef,
      fileInputPortadaRef,
    },
    actions: {
      handleFieldChange,
      handleFileFotoChange,
      handleFilePortadaChange,
      handleGuardar,
      setIsModalOpen,
    }
  };
}