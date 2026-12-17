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
  emblemPath: '/images/san-diego-emblem.webp',
  heroFallbackImage: '/images/fondoComida.webp',
  siteHeroImage: '/images/FondoDeSitio.webp',
  menuNote: 'Todos los platos fuertes vienen acompañados con sopa de la casa.',
  addressLabel: 'Caguán vía El Triunfo, Neiva, Huila, Colombia',
  locationHint:
    'Ubicación exacta de Finca SAN Diego en el mapa, y en la pestaña "Letrero" puedes ver el aviso de desvío en Street View.',
  defaultRegionLabel: 'Huila, Colombia',
  email: 'salazarospinadavidsantiago@gmail.com',
  phoneDisplay: '+57 316 5179537',
  messengerLabel: 'balneario San Diego',
  social: {
    instagram: 'https://www.instagram.com/san_diegofinca/?utm_source=ig_web_button_share_sheet',
    facebook: 'https://www.facebook.com/share/14ictCJNF33/?mibextid=wwXIfr',
  },
  instagramHighlights: {
    howToGetThere: {
      title: '¿Cómo llegar a San Diego?',
      description:
        'Mira el recorrido real desde El Caguán vía El Triunfo hasta nuestro letrero de ingreso y parqueadero privado.',
      url: 'https://www.instagram.com/reel/DgQFvdwxbQZ/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
      embedUrl: 'https://www.instagram.com/reel/DgQFvdwxbQZ/embed/',
      previewImage: '/images/ig/como-llegar.webp',
    },
    promos: [
      {
        id: 'promo-reel',
        badge: 'Publicidad Oficial',
        title: 'Vive la Experiencia San Diego',
        description:
          'Piscinas para adultos y niños, parrilla al carbón, platos típicos huilenses y descanso en familia.',
        url: 'https://www.instagram.com/reel/DgQHN5kxRX1/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
        previewImage: '/images/san-diego-emblem.webp',
      },
      {
        id: 'carta-oficial-post',
        badge: 'Carta & Novedades',
        title: 'Nuestra Carta en Instagram',
        description:
          'Consulta las publicaciones oficiales de @san_diegofinca con platos destacados y temporada.',
        url: 'https://www.instagram.com/p/DgQFgmjEUXP/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
        previewImage: '/images/ig/carta-oficial.webp',
      },
    ],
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
