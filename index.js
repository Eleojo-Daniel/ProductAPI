import express from 'express'
import bodyParser from 'body-parser'
import  productRouter from './routes/products.js'

//creating server
const app = express()

app.use(bodyParser.json())

//api/products 

app.use('/api', productRouter)


app.listen(3000, ()=> {
    console.log('Server is running on port 3000');
})