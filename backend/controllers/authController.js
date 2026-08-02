import pool from "../config/db.js";

export const registerUser = async (req , res) =>{
    const {fullname , email , password} = req.body
    
    const query = `insert into userRegister (fullname , email , password) values (
    $1 , $2 , $3 ) RETURNING *`
    const values = [fullname , email , password]

    const result = await pool.query(query , values)
    

}