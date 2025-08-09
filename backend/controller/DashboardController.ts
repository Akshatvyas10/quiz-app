
import { Request, Response } from "express";
import connection from '../Database';
import { db } from "../model/DbIndex";


interface userRegistredInterface {
  user_id: string
  user_name: string,
  email: string,
  password: string,
  user_role: string,
  created_at: string,

}
const Users = db.user;
const Question = db.question;


export const ShowActiveusersAndQuiz = async (req: Request, res: Response) => {

  const question = await Question.findAll();
  const user = await Users.findAll();

  // console.log('user = >',user)
  // console.log('question = >',question)
  try {



    if (user && question) {
      // console.log('user.length = >',user.length)
      // console.log('question.length = >',question.length)
      return res.status(200).json({ ActiveUser: user.length, ActiveQuiz: question.length });
    }


    else {
      console.log("Error =>",);
      return res.status(500).json({ message: 'An error occurred while searching for Quiz' });
    }

  }
  catch (err) {
    console.log("Error =>", err);
    return res.status(500).json({ message: 'An error occurred while searching for users' });
  }


}

