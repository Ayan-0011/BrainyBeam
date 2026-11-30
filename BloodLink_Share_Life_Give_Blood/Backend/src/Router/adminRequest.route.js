const express = require('express');
const Router = express.Router();
const authcontroller = require('../Controller/auth.controller');
const protect = require('../Middleware/auth.middleware');
const authorize = require('../Middleware/role.middleware');
const adminRequest = require('../Controller/adminRequest.controller');

Router.use(protect, authorize('admin'));

Router.get('/Patient-Request', adminRequest.getAllPatientRequest);
Router.get('/Patient-Request/:id', adminRequest.getsinglePatientRequest);



module.exports = Router
