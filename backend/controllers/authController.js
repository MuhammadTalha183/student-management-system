import pool from "../config/db.js";
import bcrypt from "bcryptjs"
// const bcrypt = require('bcrypt')

export const registerUser = async (req , res) =>{
    try{
    const {fullname , email , password} = req.body
    //  Ensure that all fileds are required
    if (!fullname || !email || !password) {
        return res.status(400).json({success: false , message : "Alll fields are Required "})

    } 
    // check if user already exist 
    const checkUserQuery = `select * from user_register where email = $1`
    const checkUserResult = await pool.query(checkUserQuery , [email])
    if (checkUserResult.rows.length > 0) {
        return res.status(400).json({success: false , message : "User Already Exist"})
    }
    const saltRound = 10
    //  Hash the password safely 
    const hashpassword = await bcrypt.hash(password , saltRound)

    const query = `insert into user_register (fullname , email , password) values (
    $1 , $2 , $3 ) RETURNING *`
    const values = [fullname , email , hashpassword]

    const result = await pool.query(query , values)

    res.status(201).json({
        success: true,
        message: "User Registered Successfully",
        user: result.rows[0]
    })
    }catch (error) {
    console.log(error);
    res.status(500).json({
        success: false,
        message: error.message
    })
}
    
}