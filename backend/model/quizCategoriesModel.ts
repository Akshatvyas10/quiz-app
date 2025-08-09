import { Sequelize, DataTypes } from "sequelize";





export default (sequelize: Sequelize, DataTypes: any) => {
    const QuizCategories = sequelize.define('quiz_categories', {
        quiz_category_id: {
            type: DataTypes.STRING(200),
            allowNull: true,

        },
        status: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
        },
        quiz_category_name: {
            type: DataTypes.STRING(200),
            allowNull: false,
            primaryKey: true
        },
        quiz_category_Details: {
            type: DataTypes.STRING(200),
            allowNull: false,

        },
        created_at: {
            type: DataTypes.STRING(200),
            allowNull: false,
        },
    }, {
        tableName: 'quiz_categories',
        timestamps: false,
    });


    return QuizCategories;
};
