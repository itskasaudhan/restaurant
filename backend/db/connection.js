import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config();

const connection = async() => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/mydb", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

  } catch (error) {
    console.error("connection string is invalid",error);
  }
}

export default connection;
