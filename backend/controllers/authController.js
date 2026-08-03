import pool from "../config/db.js";
import bcrypt from "bcryptjs";


export const registerUser = async (req , res) =>{
    try{
    const {fullname , email , password} = req.body
    //  Ensure that all fileds are required
    if (!fullname || !email || !password) {
        return res.status(400).json({success: false , message : "Alll fields are Required "})

    }
    const saltRound = 10
    //  Hash the password safely 
    const hashpassword = await bcrypt.hashpassword(password , saltRound)
    
    const query = `insert into userRegister (fullname , email , password) values (
    $1 , $2 , $3 ) RETURNING *`
    const values = [fullname , email , password]

    const result = await pool.query(query , values)
    }
    

}