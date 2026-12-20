// src/config/brandConfig.js
// ✏️ AQUÍ se edita todo el contenido del sitio: textos, banners, sucursales, horarios, moneda, impuestos y links.
// Ningún componente tiene textos de marca escritos a mano.

export const BRAND = {
  name: 'Café Aroma',
  emoji: '☕',
  slogan: 'Café & panadería artesanal',
  logo: '/logo.svg',
  placeholderImage: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=400',

  // --- Dinero e impuestos (el backend usa TASA_IMPUESTO del .env; deben coincidir) ---
  currency: { symbol: '$', code: 'USD' },
  taxRate: 0.07,
  taxLabel: 'ITBMS (7%)',
  locale: 'es-PA',

  // --- Reglas de la tienda ---
  maxQtyPerLine: 20,
  lowStockThreshold: 5,
  passwordMinLength: 8,      // debe coincidir con schemas/usuario.py
  pollIntervalMs: 6000,      // refresco de la cola de pedidos (personal)
  pollClientMs: 15000,       // refresco de "Mis pedidos"

  // --- Categorías (las reales vienen de la BD; esto solo da íconos y valores iniciales) ---
  defaultCategories: ['Bebidas Calientes', 'Bebidas Frías', 'Postres', 'Panadería'],
  categoryIcons: { 'Bebidas Calientes': '🔥', 'Bebidas Frías': '🧊', Postres: '🍰', Panadería: '🥐', Combos: '🏷️' },
  defaultCategoryIcon: '☕',
  defaultProductDescription: 'Preparado al momento con ingredientes seleccionados.',

  // --- Sucursales ---
  branches: [
    { id: 'centro', nombre: 'Aroma Casco Antiguo', direccion: 'Calle 3ra, Casco Viejo, Ciudad de Panamá', horario: 'Lun–Dom · 7:00 am – 9:00 pm', telefono: '+507 6000-0001' },
    { id: 'obarrio', nombre: 'Aroma Obarrio', direccion: 'Calle 50, Obarrio, Ciudad de Panamá', horario: 'Lun–Sáb · 6:30 am – 8:00 pm', telefono: '+507 6000-0002' },
  ],

  // --- Home ---
  hero: {
    badge: 'Edición limitada',
    title: 'Sabor artesanal en cada taza',
    text: 'Granos tostados a mano y bebidas preparadas al momento por nuestros baristas. Pide desde tu celular y retira sin filas.',
    cta: 'Explorar el menú',
    ctaSecondary: 'Ver mis pedidos',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=1000',
  },
  // `icono` usa los nombres de components/ui/Icon.jsx (leaf, bread, zap, cup, clock, pin…)
  benefits: [
    { icono: 'leaf', titulo: '100% granos orgánicos', texto: 'Cosechados de forma ética y sustentable.' },
    { icono: 'bread', titulo: 'Panadería recién horneada', texto: 'Hecha cada mañana en nuestra cocina.' },
    { icono: 'zap', titulo: 'Pick-up rápido', texto: 'Ordena desde la web y retira sin filas.' },
  ],
  banners: [
    { etiqueta: 'Recomendado', titulo: 'Cold Brew & espuma de vainilla', boton: 'Pedir Cold Brew', to: '/menu',
      imagen: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800' },
    { etiqueta: 'Para acompañar', titulo: 'Croissants & panadería artesanal', boton: 'Ver panadería', to: '/menu',
      imagen: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800' },
  ],

  // --- Checkout ---
  checkout: {
    paymentNote: 'Pagas en la sucursal al retirar tu pedido.',
    pickupNote: 'Te avisaremos cuando tu pedido esté listo. Muestra tu número de pedido al retirar.',
    namePlaceholder: 'Ej. Carlos',
  },

  // --- Contacto / redes / pie ---
  contact: { email: 'hola@cafearoma.example', phone: '+507 6000-0000', instagram: 'https://instagram.com/cafearoma', whatsapp: 'https://wa.me/50760000000' },
  footer: '© Café Aroma. Hecho con cariño.',
};
