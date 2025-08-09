import { Request, Response } from "express";
import connection from '../Database';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';

import dotenv from 'dotenv';
import { db } from "../model/DbIndex";


interface userRegistredInterface {
  user_id: string
  user_name: string,
  email: string,
  password: string,
  user_role: string,
  created_at: string,

}


// ================================================================


dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;


const Users = db.user

export const signup = async (req: Request, res: Response) => {
  const { name, email, password } = req.body
  const newUserId = uuidv4();
  const date = new Date();
  const formattedDate = date.toISOString().slice(0, 19).replace('T', ' ');
  console.log(name, email, password)

  if (name && email && password) {

    var hashedPassword = await bcrypt.hash(password, 10)
    // create user
    const createUsers = await Users.create({
      user_id: newUserId, user_name: name, email: email, user_role: 'user', created_at: formattedDate, password: hashedPassword
    })

    try {
      // new  user login
      let user: userRegistredInterface = await Users.findOne({ where: { email: email } })

      console.log('users => ', JSON.stringify(user, null, 3))
      if (user.email == email) {
        var paylode = { 'email': user.email, 'id': user.user_id }
        var key = 'keyhaikya'

        var token = jwt.sign(paylode, key, { expiresIn: '1d' });
        res.status(200).json({ data: 'login Sucessfuly', 'role': user.user_role, 'token': token, 'id': user.user_id, 'name': user.user_name })

      }
      else {
        res.status(404).json({ data: 'email not match' })
        console.log('email not match =============================================not match')
      }
    }
    catch (error) {
      if (error) {
        res.status(300).json({ data: 'User already registered ' })
        console.log(error)
      }
    }
  }
  else {
    res.status(404).json({ data: 'data not found' })
  }
};






// login api
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body



  // if email and password
  if (email && password) {
    // find user
    const result: userRegistredInterface = await Users.findOne({ where: { email: email } })

    try {
      console.log(result)
      if (result) {


        var databasePassword = result.password

        bcrypt.compare(password, databasePassword, (err, isMatch) => {

          if (isMatch) {
            var paylode = { 'email': result.email, 'id': result.user_id }
            var key = 'keyhaikya'

            var token = jwt.sign(paylode, key, { expiresIn: '1d' });

            res.cookie('token', token)
            var userDetailObject = { id: result.user_id, name: result.user_name, email: result.email }
            res.status(200).json({ data: 'login Sucessfuly', 'name': result.user_name, 'token': token, 'id': result.user_id, 'role': result.user_role })

          }

          else {
            res.status(500).json({ message: 'womething went wrong ' })

            console.log("password not match", err)

          }
        })
      }
      else {
        res.status(500).json({ err: 'womething went wrong ' })
      }
    }
    catch (error) {
      res.status(300).json({ data: 'something wents wrong ' })

    }

  }
  else {
    res.status(404).json({ data: 'data not found' })
  }
};









export const ShowAllUser = async(req: Request, res: Response) => {
  const user_id = req.params.id;
console.log(req.params)

 const result:userRegistredInterface[] =await Users.findAll({attribute:[user_id, 'user_name', 'email', 'user_role', 'created_at']})
console.log(result) 
try{
    if (result.length === 0 && result.length < 0) {
      return res.status(201).json({ message: 'No users found matching the query' });
    }
     // console.log("Search result =>", result);
    // console.log(result)
    return res.status(200).json({ data: result });
  }
    catch (err) {
      console.log("Error =>", err);
      return res.status(500).json({ message: 'An error occurred while searching for users' });
    }
   
}
































export const ShowSingleUser = async(req: Request, res: Response) => {
  // const query = req.query.query;


  const userId = req.body;
  const result = await Users.findOne({where:{user_id:userId}})
 try{

   if (result.length === 0 && result.length < 0) {
     return res.status(404).json({ message: 'No users found matching the query' });
    }
    
  
    return res.status(200).json({ data: result });
  } 
    catch (err) {
      console.log("Error =>", err);
      return res.status(500).json({ message: 'An error occurred while searching for users' });
    }
}

export const deleteUser = async(req: Request, res: Response) => {
  const  user_Id  = req.params.id;
  console.log('user_Id',req.params)

    const result =await Users.destroy({where:{user_id:user_Id}})


   
try{
    if (result.length === 0 && result.length < 0) {
      return res.status(404).json({ message: 'No users found matching the query' });
    }

    // console.log("Search result =>", result);
    console.log(result)
    return res.status(200).json({ data: result });
  }
    catch (err) {
      console.log("Error =>", err);
      return res.status(500).json({ message: 'An error occurred while searching for users' });
    }
}


export const UpdateRole =async (req: Request, res: Response) => {
  const { user_id, user_role } = req.body;
  console.log('req.body',req.body)
  const result = await Users.update({user_role:user_role},{where:{user_id:user_id}})
 try{
    if (result) {
      console.log(result)

      res.status(200).json({ message: 'user role updated' })
    }
  }
   catch(error) {
      console.log(error)

      res.status(400).json({ message: 'user role not updated' })
    }

}























// export const signupd = async (req: Request, res: Response) => {
//   const { name, email, password } = req.body
//   const newUserId = uuidv4();
//   const date = new Date();
//   const formattedDate = date.toISOString().slice(0, 19).replace('T', ' ');
//   console.log(name, email, password)

//   if (name && email && password) {
//     console.log(req.body)
//     var hashedPassword = await bcrypt.hash(password, 10)

//     const sql = `INSERT INTO users (user_id, user_name, email, password, user_role, created_at)
// VALUES ('${newUserId}','${name}', '${email}','${hashedPassword}','user','${formattedDate}')`;


//     // const values = [newUserId, name, email, hashedPassword, 'user', `'${new Date()}'`];

//     connection.execute(sql, (error, results) => {
//       if (error) {
//         res.status(300).json({ data: 'User already registered ' })
//         console.log(error)
//       }
//       else {
//         // for login in signup

//         const sql = `select * from users where email = '${email}'`
//         connection.query(sql, (error: any, result: Array<userRegistredInterface>) => {

//           var paylode = { 'email': result[0].email, 'id': result[0].user_id }
//           var key = 'keyhaikya'

//           var token = jwt.sign(paylode, key, { expiresIn: '1d' });
//           res.status(200).json({ data: 'login Sucessfuly', 'role': result[0].user_role, 'token': token, 'id': result[0].user_id, 'name': result[0].user_name })
//         })
//       }
//     })
//     console.log('Hashed password:', hashedPassword)
//   }
//   else {
//     res.status(404).json({ data: 'data not found' })
//   }
// };



// export const login = async (req: Request, res: Response) => {
//   const { email, password } = req.body

//   console.log(email, password)
//   if (email && password) {


//     const sql = `select * from users where email = '${email}'`

//     connection.query(sql, (error: any, result: Array<userRegistredInterface>) => {
//       if (error) {
//         res.status(300).json({ data: 'something wents wrong ' })

//       }
//       else {
//         console.log(result)
//         if (result[0]) {
//           // console.log(result)
//           // console.log(password)

//           var databasePassword = result[0].password

//           bcrypt.compare(password, databasePassword, (err, isMatch) => {

//             if (isMatch) {
//               var paylode = { 'email': result[0].email, 'id': result[0].user_id }
//               var key = 'keyhaikya'

//               var token = jwt.sign(paylode, key, { expiresIn: '1d' });
//               console.log(token)
//               res.cookie('token', token)
//               var userDetailObject = { id: result[0].user_id, name: result[0].user_name, email: result[0].email }
//               res.status(200).json({ data: 'login Sucessfuly', 'name': result[0].user_name,'token': token, 'id': result[0].user_id, 'role': result[0].user_role })
//               console.log(req.cookies)
//               console.log("password match => " + result)
//             }

//             else {
//               res.status(500).json({ message: 'womething went wrong ' })

//               console.log("password not match", err)

//             }
//           })
//         }
//         else {
//           res.status(500).json({ err: 'womething went wrong ' })
//         }
//       }
//     })

//   }
//   else {
//     res.status(404).json({ data: 'data not found' })
//   }
// };









// export const ShowAllUser = (req: Request, res: Response) => {
//   const user_id = req.params.id;
// console.log(req.params)


//   const sqlQ = `SELECT user_id, user_name, email, user_role, created_at FROM users where user_id != '${user_id}'`;


//   connection.query(sqlQ, (err: any, result: Array<userRegistredInterface>) => {
//     if (err) {
//       console.log("Error =>", err);
//       return res.status(500).json({ message: 'An error occurred while searching for users' });
//     }

//     if (result.length === 0 && result.length < 0) {
//       return res.status(404).json({ message: 'No users found matching the query' });
//     }

//     // console.log("Search result =>", result);
//     // console.log(result)
//     return res.status(200).json({ data: result });
//   });
// }





// export const ShowSingleUser = (req: Request, res: Response) => {
//   // const query = req.query.query;


//   const userId = req.body;
//   const sqlQ = `SELECT * FROM users WHERE user_id ='${userId}'`;


//   connection.query(sqlQ, (err: any, result: Array<userRegistredInterface>) => {
//     if (err) {
//       console.log("Error =>", err);
//       return res.status(500).json({ message: 'An error occurred while searching for users' });
//     }

//     if (result.length === 0 && result.length < 0) {
//       return res.status(404).json({ message: 'No users found matching the query' });
//     }

//     // console.log("Search result =>", result);
//     // console.log(result)
//     return res.status(200).json({ data: result });
//   });
// }
// export const deleteUser = (req: Request, res: Response) => {
//   const  user_Id  = req.params.id;
//   console.log('user_Id',req.params)


//   const sqlQ = `delete  FROM users where user_id = '${user_Id}'`;

//   connection.query(sqlQ, (err: any, result: Array<userRegistredInterface>) => {
//     if (err) {
//       console.log("Error =>", err);
//       return res.status(500).json({ message: 'An error occurred while searching for users' });
//     }

//     if (result.length === 0 && result.length < 0) {
//       return res.status(404).json({ message: 'No users found matching the query' });
//     }

//     // console.log("Search result =>", result);
//     console.log(result)
//     return res.status(200).json({ data: result });
//   });
// }
// export const UpdateRole = (req: Request, res: Response) => {
//   const { user_id, user_role } = req.body;
//   console.log('req.body',req.body)
//   var sql = `update users set user_role = '${user_role}' where user_id = '${user_id}'`
//   connection.query(sql, (err, result) => {
//     if (result) {
//       console.log(result)

//       res.status(200).json({ message: 'user role updated' })
//     }
//     else {
//       console.log(err)

//       res.status(400).json({ message: 'user role not updated' })
//     }
//   })
// }