const express = require('express')
const route = express.Router()

const {discount } = require('../controllers/discount')

route.post('/apply-discount',discount)

module.exports = route;