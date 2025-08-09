import { Sequelize } from "sequelize";

export default (sequelize: Sequelize, DataTypes: any) => {
    const Result = sequelize.define('quiz_results',
         {
        quiz_result_id: {
            type: DataTypes.STRING,
            allowNull: false
        },
        student_quiz_id: {
            type: DataTypes.STRING,
            allowNull: false
        },
        student_name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        student_quiz_name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        student_quiz_marks: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false
        },
        attempt: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        status: {
            type: DataTypes.BOOLEAN,
            allowNull: false

        }
    },
    {
        timestamps:true,
        updatedAt:false,
        createdAt:false,
        
    })
    return Result
}