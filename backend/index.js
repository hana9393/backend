//import
const express=require ('express')
require('./connection')
var stumodel=require("./model/student ")
var cors = require('cors')

//intialise
const app = express()
//middleware
app.use(express.json())
app.use(cors())


//api
app.get('/', (req, res) => {
  res.send('Hello World')
})
app.get('/trail', (req, res) => {
  res.send('this is trial api')
})
//add api
app.post("/add",(req,res)=>{
    stumodel(req.body).save()
    res.send("Data added")
})
//view api
app.get("/view",async(req,res)=>{
    var data=await stumodel.find()
    res.send(data)
})
//update api
app.put("/edit/:id",async(req,res)=>{
    await stumodel.findByIdAndUpdate(req.params.id,req.body)
    res.send("Data update")
})
//delet api
app.delete("/remove/:id",async(req,res)=>{
    await stumodel.findByIdAndDelete(req.params.id)
    res.send("Data deleted")
})

//port setting
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})