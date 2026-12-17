import express, { Router } from 'express'

const router = express.Router();

const products = [

        {
            'name':'Infinix HOT 6',
            'RAM': '2.00GB',
            'OS': 'Android 10',
            'battery': '5000mAH',
            'camera':'13M Triple Camera',
            'id':1
        },
        {
            "name":"Samsung Galaxy A14",
            "RAM":"4.00GB",
            "OS":"Android 13",
            "battery":"5000mAH",
            "camera":"50MP Triple Camera",
            'id':2
        },
        {
            "name":"Tecno Spark 10",
            "RAM":"8.00GB",
            "OS":"Android 13",
            "battery":"5000mAH",
            "camera":"50MP Dual Camera",
            'id':3
        }
    ]

router.get('/products', (req,res)=>{
    res.json(products)

})

// Creating Products

router.post('/products',(req,res)=>{
    const {name, RAM, OS, battery, camera} = req.body
     
    products.push({
        name: name,
        RAM: RAM,
        OS: OS,
        battery: battery,
        camera: camera


    })

    res.json(products)
})

//Getting products by ID
router.get('/products/:id',(req,res)=>{

    const productId = req.params.id

    const product = products.find((product)=>{
        return product.id === Number(productId)
    })
        

    res.json(product)

})

export default router