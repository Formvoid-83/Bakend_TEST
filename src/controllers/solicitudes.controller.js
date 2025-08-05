const solicitudes = require('../models/solicitud.model');
const trabajadores = require('../models/trabajador.model');

let nextId = 1;

exports.crearSolicitud = (req, res) => {
  const { trabajador_id, fecha_inicio, fecha_fin, tipo, cantidad } = req.body;

  const trabajador = trabajadores.find(t => t.id === trabajador_id);
  if (!trabajador) {
    return res.status(404).json({ message: 'Worker not found' });
  }

  if (trabajador.dias_disponibles < cantidad) {
    return res.status(400).json({ message: 'Not enough free days' });
  }

  const nuevaSolicitud = {
    id: nextId++,
    trabajador_id,
    fecha_inicio,
    fecha_fin,
    tipo,
    cantidad,
    estado: 'pendiente',
    fecha_solicitud: new Date().toISOString()
  };

  solicitudes.push(nuevaSolicitud);
  res.status(201).json(nuevaSolicitud);
};

// Aprobar solicitud
exports.aprobarSolicitud = (req, res) => {
  const id = parseInt(req.params.id);
  const solicitud = solicitudes.find(s => s.id === id);
  if (!solicitud) return res.status(404).json({ message: 'Request not found' });

  if (solicitud.estado !== 'pendiente') {
    return res.status(400).json({ message: 'Request already managed' });
  }

  const trabajador = trabajadores.find(t => t.id === solicitud.trabajador_id);
  if (trabajador.dias_disponibles < solicitud.cantidad) {
    return res.status(400).json({ message: 'Not enough free days' });
  }

  trabajador.dias_disponibles -= solicitud.cantidad;
  solicitud.estado = 'aprobada';
  solicitud.fecha_resolucion = new Date().toISOString();

  res.json(solicitud);
};

// Rechazar solicitud
exports.rechazarSolicitud = (req, res) => {
  const id = parseInt(req.params.id);
  const solicitud = solicitudes.find(s => s.id === id);
  if (!solicitud) return res.status(404).json({ message: 'Solicitud no encontrada' });

  if (solicitud.estado !== 'pendiente') {
    return res.status(400).json({ message: 'La solicitud ya fue gestionada' });
  }

  solicitud.estado = 'rechazada';
  solicitud.fecha_resolucion = new Date().toISOString();

  res.json(solicitud);
};

// Obtener historial de un trabajador
exports.obtenerHistorial = (req, res) => {
  const trabajador_id = parseInt(req.params.id);
  const historial = solicitudes.filter(s => s.trabajador_id === trabajador_id);
  res.json(historial);
};
