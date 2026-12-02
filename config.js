// Personaliza aquí productos, precios, delivery y WhatsApp.
window.STORE_CONFIG = {
  whatsapp: '51927411308',
  deliveryFee: 5,
  deliveryLabel: 'Tarifa referencial · confirma cobertura y costo por WhatsApp',
  currency: 'S/',
  products: [
    { id: 'clasica', name: 'Chicoteja clásica', category: 'Clásicas', price: 6, description: 'Chocolate intenso, pecana crocante y manjar blanco artesanal.', badge: 'La favorita', tone: 'classic', icon: '✦', available: true },
    { id: 'manjar', name: 'Corazón de manjar', category: 'Rellenas', price: 7, description: 'Un relleno suave de manjar que se funde en cada bocado.', badge: 'Hecha a mano', tone: 'manjar', icon: '♡', available: true },
    { id: 'choco', name: 'Baño de chocolate', category: 'Especiales', price: 7.5, description: 'Doble chocolate y el equilibrio perfecto de pecanas.', badge: 'Intensa', tone: 'choco', icon: '✦', available: true },
    { id: 'pecanas', name: 'Pecana crocante', category: 'Clásicas', price: 6.5, description: 'Pecanas tostadas y chocolate en una combinación especial.', badge: 'Crocante', tone: 'pecanas', icon: '❋', available: true },
    { id: 'surtida', name: 'Caja para compartir', category: 'Cajas', price: 34, description: 'Seis unidades surtidas para disfrutar en buena compañía.', badge: 'Pack x 6', tone: 'box', icon: '▧', available: true },
    { id: 'regalo', name: 'Caja dulce detalle', category: 'Cajas', price: 58, description: 'Doce chicotejas en una presentación lista para regalar.', badge: 'Pack x 12', tone: 'gift', icon: '🎁', available: true },
  ],
  offers: [
    { title: 'Pequeños placeres', quantity: 'Pack de 6', price: 34, note: 'Para compartir algo rico' },
    { title: 'Una caja de momentos', quantity: 'Pack de 12', price: 58, note: 'Nuestra selección surtida' },
    { title: 'Dulce detalle', quantity: 'Presentación regalo', price: 58, note: 'Un gesto hecho con cariño' },
  ],
  faqs: [
    ['¿Qué sabores tienen?', 'Tenemos opciones clásicas, rellenas y especiales. Escríbenos para confirmar sabores disponibles del día.'],
    ['¿Cómo hago un pedido?', 'Elige tus productos, completa tus datos y envía tu pedido por WhatsApp. Confirmaremos contigo la disponibilidad.'],
    ['¿Realizan delivery?', 'Coordinamos delivery y recojo por WhatsApp. La cobertura y el costo final se confirman antes de aceptar el pedido.'],
    ['¿Cuál es el costo de entrega?', 'El monto que ves es referencial y editable. El costo se confirma según el destino antes de cerrar el pedido.'],
    ['¿Puedo pedir una caja para regalo?', 'Sí. Cuéntanos la ocasión y coordinamos la presentación disponible.'],
    ['¿Qué métodos de pago aceptan?', 'Consulta los medios disponibles al confirmar tu pedido por WhatsApp.'],
  ],
};
