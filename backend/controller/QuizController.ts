import { Request, Response } from "express";
import connection from '../Database';
import { v4 as uuidv4 } from 'uuid';
import { db } from "../model/DbIndex";



interface quizQuestionInterface {
    question: string,
    options1: string,
    options2: string,
    options3: string,
    options4: string,
    answer: string,
    marks: string
}
interface quizInterface {
    quiz_category_id: string
    quiz_category_name: string,
    quiz_category_Details: string,
    created_at: string,

}
const QuizCategory = db.quizCategories;
const quizQuestion = db.question;

export const AddQuiz = async (req: Request, res: Response) => {
    const { questions, quiz_category_Details, quiz_category_name } = req.body;
    const newQuizId = uuidv4();
    const date = new Date();
    const formattedDate = date.toISOString().slice(0, 19).replace('T', ' ');

    if (!quiz_category_Details || !questions || !quiz_category_name) {
        return res.status(400).json({ data: 'Missing required data (quiz_category_name, quiz_category_Details, or questions)' });
    }
    console.log(req.body)
    try {
        // Save quiz category first

        const Category = await QuizCategory.create({
            quiz_category_id: newQuizId,
            quiz_category_name: quiz_category_name,
            quiz_category_Details: quiz_category_Details,
            created_at: formattedDate,
            status: true
        });

        if (Category) {
            // Save each quiz question
            const newQuizQuestionId = uuidv4();

            for (let i = 0; i < questions.length; i++) {
                const question = questions[i].question;
                const option1 = questions[i].options1 || 'undefined';
                const option2 = questions[i].options2 || 'undefined';
                const option3 = questions[i].options3 || 'undefined';
                const option4 = questions[i].options4 || 'undefined';
                const answer = questions[i].answer || 'undefined';

                var questionres = await quizQuestion.create({
                    quiz_id: newQuizQuestionId,
                    quiz_category_name: quiz_category_name,
                    question: question,
                    option1: option1,
                    option2: option2,
                    option3: option3,
                    option4: option4,
                    answer: answer,
                    created_at: formattedDate,
                    marks: 1
                });
            }

            if (questionres) {

                return res.status(200).json({ data: ' add quiz successfully' });
            }
            else {
                console.error('Error inserting quiz category:');
                return res.status(500).json({ data: 'Failed to add quiz category' });

            }
        }
        else {

            console.error('Error inserting quiz category:');
            return res.status(500).json({ data: 'Failed to add quiz category' });
        }




    } catch (error) {
        console.log('8')

        console.error('Error processing the request:', error);
        res.status(500).json({ data: 'Internal server error' });
    }
};

export const ShowQuiz = async (req: Request, res: Response) => {
    const user_id = req.params.id


    if (!user_id) {
        res.status(404).json({ data: 'user id not found' })
    }
    try {
        // const results: quizInterface[] = await QuizCategory.findAll({ where: { status: true }, order: [['created_at', 'DESC']] });

        // const QuestionAssosition= await QuizCategory.findAll({ include:{
        //     model: quizQuestion, as :'Questions'
        // }});

        // const test = await quizQuestion.findAll({
        //     where: {
        //       quiz_category_name: "JavaScript"
        //     },
        //     include: [
        //       {
        //         model: QuizCategory ,
        //         as: 'Category'
        //       }
        //     ]
        //   });

        const test = await QuizCategory.findAll({
            where : {
                quiz_category_name: "JavaScript"
            },
            include : [
                {
                    model : quizQuestion,
                as:"Question"}
            ]
        })
          
        res.status(200).json({ data: test })
    }

    catch (error) {
        console.log(error)
        res.status(300).json({ data: 'Quiz not found ' })
    }

};

export const ShowQuizAdmin = async (req: Request, res: Response) => {
    try {

        const user_id = req.params.id
        if (!user_id) {
            res.status(404).json({ data: 'user id not found' })
        }

        const results = await QuizCategory.findAll({ order: [['created_at', 'DESC']] })
        // console.log('result =>  ', results)


        res.status(200).json({ data: results });

    }

    catch (error) {
        console.log("error catch", error);
        res.status(300).json({ data: 'Quiz not found to admin' })
    }




};



export const ShowQuizQuestion = async (req: Request, res: Response) => {
    const user_id = req.params.id


    if (!user_id) {
        res.status(404).json({ data: 'user id not found' })
    }


    const results = await quizQuestion.findAll({ attributes: ['quiz_id', 'question', 'option1', 'quiz_category_name', 'option2', 'option3', 'option4', 'marks'], where: { 'quiz_category_name': user_id } });


    try {
        res.status(200).json({ data: results })
    }



    catch (error) {
        res.status(300).json({ data: 'Quiz not found ' })
        console.log(error)
    }



};







