import express from 'express';
//Generating random ID
import { v4 as uuidV4} from 'uuid';

const router = express.Router();

// Middleware
//router.use(express.json());

let products = [

        {
            'name':'Infinix HOT 6',
            'RAM': '2.00GB',
            'OS': 'Android 10',
            'battery': '5000mAH',
            'camera':'13M Triple Camera',
            'id':uuidV4()
        },
        {
            "name":"Samsung Galaxy A14",
            "RAM":"4.00GB",
            "OS":"Android 13",
            "battery":"5000mAH",
            "camera":"50MP Triple Camera",
            'id':uuidV4()
        },
        {
            "name":"Tecno Spark 10",
            "RAM":"8.00GB",
            "OS":"Android 13",
            "battery":"5000mAH",
            "camera":"50MP Dual Camera",
            'id':uuidV4()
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
        camera: camera,
        id: uuidV4()
    })

    res.json(products)
})

//Getting products by ID
router.get('/products/:id',(req,res)=>{

    const productId = req.params.id

    const product = products.find((product)=>{
        return product.id === productId
    })
        

    res.json(product)

})

//Deleting a product

router.delete('/products/:id', (req,res)=>{
    const productId = req.params.id
    products =products.filter((product)=>{
        return product.id !== productId
    })
    res.json(products)
})

//Updating a product

router.put('/products/:id', (req,res)=>{
    const productId = req.params.id

    const {name, RAM, OS, battery, camera} = req.body

    products =products.map((product)=>{
        if (product.id === productId){
            return {
                name,
                RAM,
                OS,
                battery,
                camera,
                id:product.id

            }
        }
        return product
    })
    res.json(products)
})


export default router