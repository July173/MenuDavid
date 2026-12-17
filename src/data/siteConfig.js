/**
 * Central site configuration for San Diego Restaurante & Finca.
 * Non-sensitive brand, schedule, social, and legal metadata lives here (no hardcoding in UI).
 */

export const SITE_CONFIG = {
  brandName: 'SAN DIEGO',
  subtitle: 'RESTAURANTE & FINCA',
  tagline:
    'Sabores auténticos de Colombia, piscinas y diversión campestre pensados para compartir en familia.',
  logoPath: '/logodavid.jpg',
  heroFallbackImage: '/images/fondoComida.webp',
  siteHeroImage: '/images/FondoDeSitio.webp',
  menuNote: 'Todos los platos fuertes vienen acompañados con sopa de la casa.',
  addressLabel: 'Sector El Caguán – Vía Rivera, Huila (ver letrero de ingreso en el mapa)',
  locationHint:
    'El recorrido continúa hacia la finca justo en el punto del letrero de San Diego mostrado en la vista de mapa.',
  defaultRegionLabel: 'Huila, Colombia',
  social: {
    instagram: 'https://www.instagram.com/san_diegofinca/?utm_source=ig_web_button_share_sheet',
    facebook: 'https://www.facebook.com/share/14ictCJNF33/?mibextid=wwXIfr',
  },
  schedules: [
    {
      days: 'Martes a Domingo',
      hours: '11:00 AM - 6:00 PM',
    },
    {
      days: 'Lunes',
      hours: 'Cerrado (A menos que sea festivo: 11:00 AM - 6:00 PM)',
    },
  ],
  highlights: [
    {
      id: 'gastronomia',
      title: 'GASTRONOMÍA',
      description:
        'Platos típicos colombianos, parrilla, mariscos y más, preparados con ingredientes frescos y recetas de tradición.',
      icon: 'utensils',
    },
    {
      id: 'diversion',
      title: 'DIVERSIÓN',
      description:
        'Piscinas para adultos y niños, bolirana y espacios campestres pensados para el disfrute de toda la familia.',
      icon: 'sparkles',
    },
    {
      id: 'reservas',
      title: 'RESERVAS',
      description:
        'Arma tu pedido o consulta disponibilidad para mesas y eventos directamente por WhatsApp.',
      icon: 'award',
    },
  ],
  siteFeatures: [
    'Excelente parqueadero privado',
    'Seguridad privada y zona cercada',
    'Zonas campestres y al aire libre',
    'Menú de platos calientes todo el día',
  ],
  legal: {
    termsTitle: 'Términos y Condiciones',
    termsSections: [
      {
        heading: '1. Pedidos y Reservas',
        body: 'Los pedidos y reservas solicitados a través de esta carta digital se confirman directamente por nuestro canal oficial de WhatsApp según disponibilidad de cocina y aforo del día.',
      },
      {
        heading: '2. Precios y Vigencia',
        body: 'Todos los valores están expresados en pesos colombianos (COP) e incluyen la información de sus presentaciones. Los platos fuertes incluyen acompañamiento de sopa de la casa según disponibilidad.',
      },
      {
        heading: '3. Uso de Instalaciones',
        body: 'El acceso a piscinas y zonas de bolirana está sujeto a las normas internas de seguridad y convivencia de San Diego Restaurante & Finca.',
      },
    ],
    privacyTitle: 'Política de Privacidad y Habeas Data',
    privacySections: [
      {
        heading: '1. Tratamiento de Datos (Ley 1581 de 2012)',
        body: 'Esta carta digital no recolecta ni almacena datos personales en bases de datos ocultas ni utiliza cookies de rastreo publicitario. Tu pedido temporal se guarda únicamente en el almacenamiento local de tu navegador.',
      },
      {
        heading: '2. Contacto por WhatsApp',
        body: 'Al enviar una consulta, reserva o pedido, compartes voluntariamente tu información directamente en WhatsApp para gestionar la atención del servicio solicitado.',
      },
      {
        heading: '3. Derechos del Titular',
        body: 'Puedes solicitar actualización, rectificación o eliminación de cualquier información compartida en nuestras conversaciones de atención al cliente en cualquier momento.',
      },
    ],
  },
};
