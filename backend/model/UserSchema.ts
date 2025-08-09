"use strict";
import { DataType, Sequelize } from "sequelize";

export default (sequelize: Sequelize, DataTypes: any) => {
    const User = sequelize.define('users',
        {
            user_id: {
                type:DataTypes.STRING(500),
                primaryKey:true
            },
            user_name: {
                type:DataTypes.STRING(100),
                allowNull:false
            },
            email: {
                type:DataTypes.STRING(100),
                allowNull:false,
                unique:true
            },
            user_role: {
                type:DataTypes.STRING(50),
                allowNull:false
            },
            created_at: {
                type: DataTypes.DATE,
                allowNull: false
            },
            password: {
                type:DataTypes.STRING(500)
            }
        },
    {
        timestamps:true,
        updatedAt:false,
        createdAt:false,
        
    })

    return User
}