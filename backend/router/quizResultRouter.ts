const express = require('express');

import { AddStudentResultRecord, checkStudentQuiz ,showResult, showResultToAdmin} from "../controller/QuizResultController";
import authenticateJWT from "../middleware/authantication";
const result = express.Router();


// check score of quiz
result.use('/check',authenticateJWT,checkStudentQuiz);
// show score to user

result.use('/student-result/:id',authenticateJWT,showResult);
// add score to db

result.use('/student-score',authenticateJWT,AddStudentResultRecord);

// update student record
result.use('/Update-score',authenticateJWT,AddStudentResultRecord);

// show score to admin
result.use('/show-result/:id',authenticateJWT,showResultToAdmin);


export default result;