import { Request, Response } from "express";
import connection from '../Database';
import { v4 as uuidv4 } from 'uuid';
import { db } from "../model/DbIndex";




interface quizResultInterface {
  quiz_Results_id: string
  student_quiz_id: string,
  student_quiz_name: string,
  student_quiz_marks: string,
  status: string,
  created_at: string,
  attempt: number
  student_name: string
}
interface quizQuestionInterface {
  quiz_id: string,
  question: string,
  option1: string,
  option2: string,
  option3: string,
  option4: string,
  answer: string,
  marks: string
}


const Result = db.result;
const QuizQuestion = db.question;

export const AddStudentResultRecord = async (req: Request, res: Response) => {
  const { student_quiz_id, student_quiz_name, student_quiz_marks, student_name } = req.body
  const neResultId = uuidv4();
  const date = new Date();
  const formattedDate = date.toISOString().slice(0, 19).replace('T', ' ');
  console.log(student_quiz_id, student_quiz_name, student_quiz_marks)

  console.log(req.body)
  if (!student_quiz_id && !student_quiz_name && !student_quiz_marks) {
    res.status(404).json({ data: 'data not found' })
  }



  try {
    console.log('first')
    const results = await Result.findAll({
      attributes: ['student_quiz_id', 'student_quiz_name', 'attempt'],
      where: {
        student_quiz_id: student_quiz_id,
        student_quiz_name: student_quiz_name
      },
      order: [['created_at', 'DESC']]
    });
    //   for update existing score score
    if (results.length > 0) {
      console.log('first 2 results.length => ', results.length)

      console.log('first 3 results = > ', results)
      console.log('first results[0].attempt + 1 = > ', results[0].attempt + 1)
      const update = await Result.update({
        student_quiz_marks: student_quiz_marks,
        attempt: results[0].attempt + 1,
        created_at: formattedDate
      }, {
        where: {
          student_quiz_id: student_quiz_id
          , student_quiz_name: student_quiz_name
        }
      })
      console.log('first 4')

      console.log('results[0].attempt +1 => ', update)


      res.status(200).json({ data: ' for update existing score score AddStudentResultRecord registered' })
    }


    else {
      console.log('first 5')
      // for new Insert score
      const Insert = await Result.create({
        quiz_result_id: neResultId,
        student_quiz_id: student_quiz_id,
        student_quiz_name: student_quiz_name,
        student_quiz_marks: student_quiz_marks,
        created_at: formattedDate,
        status: true,
        attempt: 1,
        student_name: student_name

      })
      if (Insert) {
        res.status(201).json({ data: '1AddStudentResultRecord registered' })
        console.log(Insert)
      } else {
        res.status(300).json({ data: ' for new Insert score AddStudentResultRecord already registered ' })
      }
    }

  }
  catch (error) {
    console.log(error);
    return res.status(500).json({ error: 'Database error', details: error });
  }


};


export const checkStudentQuiz = async (req: Request, res: Response) => {
  const { quiz_id, studentAnswer, student_id } = req.body;

  if (!quiz_id || !studentAnswer || !student_id) {
    return res.status(400).json({ error: 'Missing required data' });
  }

  const quizIds = Array.isArray(quiz_id) ? quiz_id : [quiz_id];


  try {
    const results = await QuizQuestion.findAll({ attributes: ['quiz_id', 'question', 'answer'] });

    if (results.length === 0) {
      return res.status(404).json({ error: 'No quiz questions found' });
    }

    let score = 0;

    quizIds.forEach((id, index) => {
      const correctAnswer = results.find((q: any) => q.quiz_id === id)?.answer;

      if (correctAnswer && correctAnswer === studentAnswer[index]) {
        score++;
      }
    });
    const totalQuestions = quiz_id.length;
    const percentage = (score / totalQuestions) * 100;
    res.status(200).json({
      quiz_id: quizIds,
      student_id,
      totalQuestions: quiz_id.length,
      percentage,
    });

  }
  catch (error) {
    console.log(error);
    return res.status(500).json({ error: 'Database error', details: error });
  }
};

export const showResultToAdmin = async (req: Request, res: Response) => {
  const user_id = req.params.id;

  if (!user_id) {
    return res.status(400).json({ error: 'Missing required data' });
  }


  try {
    const results = await Result.findAll({ order: [['created_at', 'DESC']] });
    // if (results.length === 0) {
    //   return res.status(404).json({ error: 'No quiz questions found' });
    // }

    res.status(200).json({ data: results });
  }
  catch (error) {
    console.log(error);
    return res.status(500).json({ error: 'Database error', details: error });
  }


};
export const showResult = async (req: Request, res: Response) => {
  const user_id = req.params.id;

  if (!user_id) {
    return res.status(201).json({ error: 'Missing required data' });
  }

  try {
    const showResult = await Result.findAll({ where: { student_quiz_id: user_id } });

    if (!showResult) {
      return res.status(404).json({ error: 'Result not found' });
    }

    return res.status(200).json({ data: showResult });
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ error: 'Database error', details: error });
  }
};
export const UpdateStudentResultRecord = async (req: Request, res: Response) => {
  const { student_quiz_id, student_quiz_name, student_quiz_marks } = req.body
  const neResultId = uuidv4();
  const date = new Date();
  const formattedDate = date.toISOString().slice(0, 19).replace('T', ' ');
  console.log(student_quiz_id, student_quiz_name, student_quiz_marks)

  console.log(req.body)
  if (!student_quiz_id && !student_quiz_name && !student_quiz_marks) {
    res.status(404).json({ data: 'data not found' })
  }


  try {
    const updateResult = await Result.update({ student_quiz_marks: student_quiz_marks }, {
      WHERE: { student_quiz_id: student_quiz_id, student_quiz_name: student_quiz_name }
    })
    res.status(200).json({ data: 'AddStudentResultRecord registered' })
  }
  catch (error) {
    res.status(300).json({ data: 'AddStudentResultRecord already registered ' })
    console.log(error)
  }




};




// ====================================================================================

export const AddStudentResultRecords = (req: Request, res: Response) => {
  const { student_quiz_id, student_quiz_name, student_quiz_marks, student_name } = req.body
  const neResultId = uuidv4();
  const date = new Date();
  const formattedDate = date.toISOString().slice(0, 19).replace('T', ' ');
  console.log(student_quiz_id, student_quiz_name, student_quiz_marks)

  console.log(req.body)
  if (!student_quiz_id && !student_quiz_name && !student_quiz_marks) {
    res.status(404).json({ data: 'data not found' })
  }



  const sql = `SELECT student_quiz_id,student_quiz_name,attempt FROM quiz_results WHERE student_quiz_id = '${student_quiz_id}' AND student_quiz_name = '${student_quiz_name}' ORDER BY created_at DESC`;

  connection.query(sql, (error: Error, results: quizResultInterface[]) => {
    if (error) {
      console.log(error);
      return res.status(500).json({ error: 'Database error', details: error });
    }
    //   for update score
    if (results.length > 0) {
      const sql = `UPDATE quiz_results 
        SET student_quiz_marks = '${student_quiz_marks}', 
          attempt = '${results[0].attempt + 1}', 
            created_at = '${formattedDate}' 
        WHERE student_quiz_id = '${student_quiz_id}' 
          AND student_quiz_name = '${student_quiz_name}'
         `


      console.log('results[0].attempt +1 => ', results)

      connection.execute(sql, (error, results) => {
        if (error) {
          res.status(300).json({ data: 'AddStudentResultRecord already registered ' })
          console.log(error)
        } else {
          res.status(200).json({ data: 'AddStudentResultRecord registered' })
        }

      })

    }
    else {

      const sql = `INSERT INTO quiz_results (quiz_result_id ,student_quiz_id, student_quiz_name, student_quiz_marks  ,created_at ,status ,attempt,student_name ) 
VALUES ('${neResultId}','${student_quiz_id}','${student_quiz_name}','${student_quiz_marks}','${formattedDate}',${true} ,${1} , '${student_name}')`;



      connection.execute(sql, (error, results) => {
        if (error) {
          res.status(300).json({ data: 'AddStudentResultRecord already registered ' })
          console.log(error)
        } else {
          res.status(200).json({ data: 'AddStudentResultRecord registered' })
        }

      })

    }



  });










};

