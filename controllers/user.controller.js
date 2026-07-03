import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";

const getAllUsers =  async (req,res)=>{
    try {
        const users=await userModel.find();

        if(!users){
            return res.status(404).json({message:"no users found"})
        }

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

const createUser =  async (req,res)=>{
    try {
        const {name,email,password}=req.body;
        if(!name || !email || !password){
            return res.status(400).json({message:"all fileds are required"});
        }
        const existingUser=await userModel.findOne({email});

        if(existingUser){
            return res.status(400).json({message:"user already exists"});

        }
        const hashedPassword=await bcrypt.hash(password,10);
        console.log(hashedPassword);
        const user=await userModel.create({name,email,password:hashedPassword});

        res.status(201).json({message:"user created successfully"},user);


    } catch (error) {
        console.log(error);
        res.status(500).json({message:error.message});
    }
}

const getUserById = async (req,res)=>{
    try {
        const id=req.params.id;
        const user=await userModel.findById(id);
        if(!user){
            return res.status(404).json({message:"user not found"});
        }
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

const updateUser =  async (req,res)=>{
    try {
        const id=req.params.id;
        const {name,email,password}=req.body;

        const user=await userModel.findById(id);

        if(!user){
            return res.status(404).json({message:"user not found"});
        }
        const hashedPassword=await bcrypt.hash(password,10);

        user.name=name || user.name;
        user.email=email || user.email;
        user.password=hashedPassword || user.password;
        user.save();

        res.status(200).json({message:"user updated successfully"},user);

    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
const deleteUser = async (req,res)=>{
    try {
        const id=req.params.id;
        const user=await userModel.findByIdAndDelete(id);

        if(!user){
            return res.status(404).json({message:"user not found"});
        }
        return res.status(200).json({message:"user deleted successfully"});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
export {getAllUsers,createUser,getUserById,updateUser,deleteUser};