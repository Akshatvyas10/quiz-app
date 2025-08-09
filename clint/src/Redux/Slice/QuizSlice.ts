import { createSlice } from '@reduxjs/toolkit';

const quizSlice = createSlice({
  name: 'quiz',
  initialState: {
    quiz_category_id: '',
    quiz_category_details:''
  },
  reducers: {
    setQuizCategoryDetails: (state, action) => {
      state.quiz_category_details = action.payload;

    },
    setQuizCategoryid: (state, action) => {
        state.quiz_category_id = action.payload;
        
      },
  },
});

export const { setQuizCategoryDetails,setQuizCategoryid } = quizSlice.actions;
export default quizSlice.reducer;