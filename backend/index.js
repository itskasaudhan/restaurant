import express from 'express'
import dotenv from 'dotenv';
import connection from './db/connection.js';
import cors from 'cors'

dotenv.config();

const app=express();

app.use(cors());
app.use(express.json()); 

import authRouter from './routes/auth.js'

app.use("/user",authRouter);

app.listen(process.env.PORT,()=>{
    connection();
    console.log(`server started ${process.env.PORT}`);
})