const express = require('express');
const app = express();
const solicitudesRoutes = require('./routes/solicitudes.routes');

app.use(express.json());

app.use('/api/solicitudes', solicitudesRoutes);

module.exports = app;
