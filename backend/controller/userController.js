import { user} from "../models/user.js";
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config();

export const signup= async(req,res)=>{
    try {
        const {name,email,password}= req.body;
        
        const User= await user.findOne({email});
        if(User){
            return res.json("User is already registered");
        }


        const newUser= new user({
            name:name,
            email:email,
            password:password
        });
        await newUser.save();

        const token = jwt.sign({email},process.env.JWT_KEY);

        return res.json({
            message:"user registered successfully",
            token:token
        });

    } catch (error) {
        console.error("error occured",error);
    }
}

export const handleLogin= async (req,res)=>{
    const {email,password}=req.body;

    
    const derivedUser= await user.findOne({email});
    if(!derivedUser) return res.json("invalid user");

    if(email!==derivedUser.email) return res.json("email invalid");
    if(password!==derivedUser.password) return res.json("password invalid");
    

    if (derivedUser){
     const token = jwt.sign({email},process.env.JWT_KEY);

        return res.json({
            message:"user login successfully",
            token:token
        });
    }

}
