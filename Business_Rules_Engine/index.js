const express = require('express')
const app = express();
require('dotenv').config();
const PORT = process.env.PORT || 3000
const route = require('./routes/route')

app.use(express.json());
app.use('/api',route)

app.listen(PORT,(req,res) =>{
    console.log(`Server running on port ${PORT}`)
})