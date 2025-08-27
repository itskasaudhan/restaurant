import mongoose from "mongoose";

const UserSchema= new mongoose.Schema({
     name:{
        type:String,
     },
     email:{
        type:String,
        required:true,
        unique:true,
     },
     password:{
        type:String,
        required:true,
        unique:true
     }
});

export const user=mongoose.model("user",UserSchema);