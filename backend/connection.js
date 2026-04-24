const mongoose = require('mongoose');
mongoose.connect("mongodb+srv://Hana:Hana@cluster0.x17y6cw.mongodb.net/?appName=Cluster0")
.then(()=>{
    console.log("connected");
})
.catch((err)=>{
    console.log(err)
});