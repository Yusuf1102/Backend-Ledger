const express = require('express')
const authController = require('../controllers/auth.controller')
  

const router = express.Router()

/* POST /api/auth/register - user registration */
router.post('/register', authController.userRegisterController);

/* POST /api/auth/login - user login */
router.post('/login', authController.userLoginController);

module.exports = router
