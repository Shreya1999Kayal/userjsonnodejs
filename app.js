const express = require("express")
const app = express()
const ejs = require("ejs")

app.set('view engine', 'ejs')
app.set('views', 'views')


const userroute = require('./app/routes/userrouters.js')

app.use(userroute)
app.use(express.static("public"))

const port = 3500
app.listen(port, ()=>{
    console.log("Successfully running on ", port)
})
