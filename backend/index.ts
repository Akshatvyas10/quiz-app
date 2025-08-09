import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import router from './router/Authrouter';
import Quiz from './router/Quizrouter';
import Dashboard from './router/DashboardRouter';
import result from './router/quizResultRouter';


dotenv.config();

const app = express();
const Port = process.env.PORT || 3002;

const corsOptions = {
  origin: '*'
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions)); 

app.use('/user', router);
app.use('/quiz', Quiz);
app.use('/result', result);
app.use('/dashboard', Dashboard);
app.listen(Port, () => {
  console.log(`Server started at http://localhost:${Port}`);
});
