import { DataTypes, Sequelize } from "sequelize";
import UserModel from "./UserSchema";
import QuestionSchema from "./QuestionSchema";
import quizCategoriesModel from "./quizCategoriesModel";
import ResultModel from "./ResultModel";

const db :any= {};

const sequelize = new Sequelize('quiz','root','Anand@123',{
    host:'localhost',
    dialect:'mysql'
})
const User = UserModel(sequelize,DataTypes)
const Question = QuestionSchema(sequelize,DataTypes)
const QuizCategories = quizCategoriesModel(sequelize,DataTypes)
const Result = ResultModel(sequelize,DataTypes)
    Result.sync()
db.sequelize = sequelize;
db.Sequelize =  Sequelize;
db.user = User;
db.question = Question;
db.quizCategories = QuizCategories;
db.result = Result;
sequelize.authenticate().then(()=>console.log('Connected')).catch((err)=>console.log('DB Error => ',err))
   
   
    
QuizCategories.hasMany(Question, { foreignKey: 'quiz_category_name', as: 'Question' });

Question.belongsTo(QuizCategories, { foreignKey: 'quiz_category_name', targetKey:'quiz_category_name', as: 'Category' });

export {db};
