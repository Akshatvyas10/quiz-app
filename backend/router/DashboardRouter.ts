const express = require('express');

import { ShowActiveusersAndQuiz } from "../controller/DashboardController";
import authenticateJWT from "../middleware/authantication";
const Dashboard = express.Router();



Dashboard.use('/active-user&quiz-count',authenticateJWT,ShowActiveusersAndQuiz);


export default Dashboard;
