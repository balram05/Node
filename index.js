// console.log("hello to nodejs")
const express =require('express');
const app =express();
app.get('/', (req,res)=>{
    res.send("hello foem the server")
})
app.listen(3000,()=>console.log("server is running at port 3000!"))