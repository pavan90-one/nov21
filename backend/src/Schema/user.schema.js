//const { required } = require("joi");
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true, 'Please provide a name for the patient.'],
        trim: true // Automatically trims whitespace
    },
    userEmail: {
        type: String,
        unique: true, // Ensures email is unique across documents
    },
    userLastName: {
        type: String,
        required: true, // Ensures email is unique across documents
    },
    userPassword: {
        type: String,
        required: true, // Ensures email is unique across documents
    },
    userPhone: {
       type: Number,
        required: true
    },
    userGender: {
        type: String,
        required:true
    },
    userStatus: {
        type: Boolean,
        required:true,
        default:1
    },
    createdAt: {
        type: Date,
        default: Date.now // Sets default value to current date/time
    },
    updatedAt: {
        type: Date        
    }
});
module.exports =mongoose.model("User",userSchema)
