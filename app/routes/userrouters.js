const express = require('express')
const router = express.Router()
const usercontroller = require('../controllers/usercontrollers.js')


router.get('/user', usercontroller.user)

module.exports = router

