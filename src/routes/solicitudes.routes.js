const express = require('express');
const router = express.Router();
const controller = require('../controllers/solicitudes.controller');
// PAra testeo
router.get('/test', (req, res) => {
  res.json({ message: 'Ruta de solicitudes funciona' });
});

router.post('/', controller.crearSolicitud);
router.patch('/:id/aprobar', controller.aprobarSolicitud);
router.patch('/:id/rechazar', controller.rechazarSolicitud);
router.get('/historial/:id',  controller.obtenerHistorial);

module.exports = router;
