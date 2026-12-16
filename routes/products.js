import express, { Router } from 'express'

const router = express.Router();

const products = [

        {
            'name':'Infinix HOT 6',
            'RAM': '2.00GB',
            'OS': 'Android 10',
            'battery': '5000mAH',
            'camera':'13M Triple Camera'
        },
        {
            "name":"Samsung Galaxy A14",
            "RAM":"4.00GB",
            "OS":"Android 13",
            "battery":"5000mAH",
            "camera":"50MP Triple Camera"
        },
        {
            "name":"Tecno Spark 10",
            "RAM":"8.00GB",
            "OS":"Android 13",
            "battery":"5000mAH",
            "camera":"50MP Dual Camera"
        }
    ]

router.get('/products', (req,res)=>{
    res.json(products)

})

router.post('/products',(req,res)=>{
    const {name, RAM, OS, battery, camera} = req.body
    console.log(name);
})


export default router