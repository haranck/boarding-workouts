const express = require('express')

const app = express()
const router =  express.Router()

router.use((req,res,next)=>{
    console.log(req.method)
    next()
})

router.get("/",(req,res)=>{
    res.send("helo")
})

app.use('/',router)
app.listen(4000,()=>console.log("server runnign  3000 "))
