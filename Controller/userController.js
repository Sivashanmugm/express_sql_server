import UserModel from "../Model/userModel.js";

export const createUser = async (req,res) => {
    try{
        const response = await UserModel.createUser(req.body);    
        res.status(201).json({
            message: "user created"
            userId: response
        })
    }
    catch (err) {
        res.status(500).json({ error: err.message})
    }
}