import { Request, Response } from "express";
import connection from '../Database';

import { v4 as uuidv4 } from 'uuid';
import { db } from "../model/DbIndex";




interface quizCategoryInterface {
  quiz_category_id: string
  quiz_category_name: string,
  quiz_category_Details: string,
  created_at: string,


}
const QuizCategory = db.quizCategories;

export const AddQuizCategory = async (req: Request, res: Response) => {
  const { quiz_category_id, quiz_category_name, quiz_category_Details } = req.body
  const newUserId = uuidv4();
  const date = new Date();
  const formattedDate = date.toISOString().slice(0, 19).replace('T', ' ');
  console.log(quiz_category_id, quiz_category_name, quiz_category_Details)

  console.log(req.body)
  if (!quiz_category_id && !quiz_category_name && !quiz_category_Details) {
    res.status(404).json({ data: 'data not found' })
  }

  const InsertCategory = await QuizCategory.create({
    quiz_id: newUserId,
    quiz_category_name: quiz_category_name,
    quiz_category_Details: quiz_category_Details,
    created_at: formattedDate

  })


  try {
    if (InsertCategory) { res.status(200).json({ data: 'quiz_categories registered' }) }
  }
  catch (error) {
    res.status(300).json({ data: 'quiz_categories already registered ' })
    console.log(error)
  }



};




export const updateStatus = async (req: Request, res: Response) => {
  const { status, quiz_category_id } = req.body
  const user_id = req.params.id

  console.log(req.body)
  if (!status && !user_id && !quiz_category_id) {
    res.status(404).json({ data: 'data not found' })
  }


  const UpdateCategories = await QuizCategory.update({ status: status }, { where: { quiz_category_id: quiz_category_id } })


  try {
    if (UpdateCategories) {
      res.status(200).json({ data: 'status change' })
    }
  }
  catch (error) {
    res.status(300).json({ data: 'status not change ' })
    console.log(error)
  }



};
