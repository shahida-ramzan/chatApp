import mongoose from "mongoose";

let conn = null;
export async function conncetDB(){
    if (conn) return conn;
    conn = await mongoose.connect(process.env.MOGODB_URI);
    console.log("MongoDB Connected");
    return conn;
}

const UserSchema = new mongoose.Schema({
    name:String,
    createdAt: { type: Date, default: Date.now}
});

const ChatSchema = new mongoose.Schema({
    channel : String,
name:String,
createdAt: { type: Date, default: Date.now}
})