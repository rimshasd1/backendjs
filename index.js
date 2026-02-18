require('dotenv').config() // or import 'dotenv/config' if you're using ES6
const express= require('express')
const app=express()
const port=3000
const github={
    name:'rimsha',
    age:35
}
app.get('/',(req,res)=>{
    res.send('Hello world!')
})
app.get('/fun',(Req,res)=>{
    res.send("<h1>let's have some fun</h1>")
})

app.get('/data',(req,res)=>{
    res.send(github)
})
app.listen(process.env.PORT,(   )=>{
    console.log(`app is listening on port : ${process.env.PORT}`)
})

console.log("just trying")
