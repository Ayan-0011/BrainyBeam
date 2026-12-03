const express = require('express');
const Router = express.Router();
const authcontroller = require('../Controller/auth.controller');
const protect = require('../Middleware/auth.middleware');
const authorize = require('../Middleware/role.middleware');

Router.post('/register', authcontroller.registerUser);
Router.post('/register/patient', authcontroller.registerPatient);
Router.post('/register/donor', authcontroller.registerDonor);

Router.post('/login', authcontroller.login);
Router.post('/admin/login', authcontroller.adminLogin);
Router.post('/logout', authcontroller.logout);

Router.get('/admin', protect, authorize("admin"), (req, res) => {
    res.json({ message: "Welcome Admin" });
});

Router.get('/me', protect, (req, res) => {
    res.status(200).json({ user: req.user });
});

Router.put('/profile-update', protect, authcontroller.updateProfile)

module.exports = Router;