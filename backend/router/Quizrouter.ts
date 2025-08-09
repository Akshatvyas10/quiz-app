const express = require('express');

import { updateStatus } from "../controller/QuizCategoryController";
import { AddQuiz, ShowQuiz, ShowQuizAdmin, ShowQuizQuestion } from "../controller/QuizController";
import authenticateJWT from "../middleware/authantication";
const Quiz = express.Router();



Quiz.use('/add-quiz',authenticateJWT,AddQuiz);
Quiz.use('/quiz/:id',authenticateJWT,ShowQuiz);
Quiz.use('/show-admin-quiz/:id',authenticateJWT,ShowQuizAdmin);
Quiz.use('/update-status/:id',authenticateJWT,updateStatus);

Quiz.use('/quiz-question/:id',authenticateJWT,ShowQuizQuestion);



export default Quiz;
