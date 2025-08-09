import { DataType, Sequelize } from "sequelize";

export default (sequelize:Sequelize,DataTypes:any)=>{
    const Question = sequelize.define('quiz_questions',{
        quiz_id :{
            type:DataTypes.STRING(500),
            primaryKey:true
        },
         question :{
            type:DataTypes.STRING(400),
            allowNull:false
        },
         option1 :{
            type:DataTypes.STRING(200),
            allowNull:false

        },
         option2 :{
            type:DataTypes.STRING(200),
            allowNull:false

        },
         option3 :{
            type:DataTypes.STRING(200),
            allowNull:false

        },
         option4 :{
            type:DataTypes.STRING(200),
            allowNull:false

        },
         answer :{
            type:DataTypes.STRING(300),
            allowNull:false

        },
         quiz_category_name :{
            type:DataTypes.STRING(200),
           
           
            

        },
         created_at :{
            type:DataTypes.DATE,
           

        },
         marks :{
        type:DataTypes.INTEGER,
        allowNull:false

         }
},{updatedAt:false,createdAt:false})
// QuizCategories.hasMany(Question,{foreignKey:'quiz_category_name', as :'Questions'} )
// Question.belongsTo(QuizCategories,{foreignKey:'quiz_category_name', as :'Question'})+

// Question.associate=function(models)
// {
//     this.belongsTo(models)
// }

return Question
}