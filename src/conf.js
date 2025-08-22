const mongoose = require('mongoose')
const connect = mongoose.connect("mongodb://localhost:27017/authentication")

connect.then(()=>{
    console.log('database is connnected')
}).catch(()=>{
    console.log('database is not connected')
});

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,   // name must be provided
        trim: true        // removes extra spaces
    },
    email: {
        type: String,
        required: true,
        unique: true,     // no duplicate emails
        lowercase: true,  // always store in lowercase
        match: [/^\S+@\S+\.\S+$/, "Invalid email format"] // regex validation
    },
    password: {
        type: String,
        required: true,
        minlength: 6      // minimum length for security
    }
}, { timestamps: true }); 


const collection = new mongoose.model("userdata", userSchema )

module.exports = collection ;