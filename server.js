const express = require("express")
const mongoose = require("mongoose")
const app = express();
const todoModel= require("./models/todo.js")
app.set("view engine", "ejs")
app.use(express.urlencoded({extended : true}))
app.use(express.json())

// db connection
mongoose.connect('mongodb://localhost:27017/')
.then(()=> console.log("DB Connected"))
.catch((err)=>console.log(err))

app.get("/",async(req,res)=>{
    const todos = await todoModel.find()
    res.render("index",{todos})
})

app.post("/add", async(req,res)=>{
    const data = req.body
    await todoModel.insertOne({task: data.task, done: data.done})
    res.redirect("/")
})

app.listen(3000,()=>{
    console.log("http://localhost:3000");
})