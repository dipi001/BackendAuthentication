const express = require('express')
const path = require('path')
const bcrypt = require('bcryptjs')
const collection = require("./conf")

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.set('view engine', 'ejs')

app.get('/', (req,res)=>{
    res.render("loginpage");
})
app.get('/signup', (req,res)=>{
    res.render("signup");
})

app.post("/signup", async (req,res)=>{
    const data = {
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    }

    const existingUser = await collection.findOne({email: data.email});
    if(existingUser){
        res.send("user already exists")
    }else{

            // Generate salt (10 rounds is recommended)
        const salt = await bcrypt.genSalt(10);

        // Hash the password
        const hashedPassword = await bcrypt.hash(data.password, salt);
        data.password = hashedPassword

            const userData = await collection.create(data)
console.log(userData);
res.send("registered successfully");
    }


});



//user login

app.post("/", async (req,res)=>{
    try{
        const exist = await collection.findOne({email: req.body.email});
        if(!exist){
            res.send("please register first")
        }
        const isPasswordMatch = await bcrypt.compare(req.body.password, exist.password);
        if(isPasswordMatch){
            res.render("home");
        }else{
            res.send("password is incorrect")
        }
    }catch{
        res.send("wrong details")
    }
})

const port = 5000;
app.listen(port, ()=>{
    console.log(`server is running at ${port}`)
})