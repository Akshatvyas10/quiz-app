import { configureStore } from '@reduxjs/toolkit';
import quizReducer from '../Slice/QuizSlice';

export const store = configureStore({
  reducer: {
    quiz: quizReducer,
  },
});