const express=require("express");
const app=express();
const port=7000;

app.use("/hello",(req,res)=>{
    res.send("Welcome to server 9000-hell0")
})


app.use((req,res)=>{
    res.send("Welcome to server 9000")
})


app.listen(port,()=>{
    console.log('server started succesfully')
});

app.listen(port,()=>{
    console.log('server started succesfully')
});