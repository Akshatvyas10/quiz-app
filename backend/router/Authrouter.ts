const express = require('express');
import {  deleteUser, login, ShowAllUser, signup, UpdateRole } from "../controller/Auth"
import authenticateJWT from "../middleware/authantication";
const router = express.Router();


router.use('/signup',signup);
router.use('/login',login);
router.use('/show-all-users/:id',authenticateJWT,ShowAllUser);
router.put('/update-role',authenticateJWT,UpdateRole);
router.use('/:id',authenticateJWT,deleteUser);

export default router;
