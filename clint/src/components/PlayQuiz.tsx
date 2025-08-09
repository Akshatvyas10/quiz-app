import React, { useState } from 'react';
import { axiosInstance } from '../Interceptor/AxiosInterceptor';
import { useNavigate, useParams } from 'react-router-dom';
import Instructions from './Instructions';
import Swal from 'sweetalert2';
import { TbClock } from "react-icons/tb";
import { useQuery } from '@tanstack/react-query';
interface quizQuestionInterface {
  quiz_id: string;
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  answer: string;
  marks: string;
  quiz_category_name: string;
}

const QuizPage: React.FC = () => {
  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string | null }>({});
  const nevigate = useNavigate()
  const [start, setStart] = useState<boolean>(false);
  const [time, setTime] = useState<number>(0);
  const { id } = useParams();
  const studentId = localStorage.getItem('user_id');
  const studentName = localStorage.getItem('name');
  let timerInterval: any;




  const { data: shwQuestion = [], isLoading } = useQuery<quizQuestionInterface[]>({

    queryKey: ['quiz-question', id],
    queryFn: async () => {
      const { data } = await axiosInstance.get(`quiz/quiz-question/${id}`);
      return data.data;
    }
  });


  const handleSubmit = (quiz_category_name: string) => {
    if (Object.keys(selectedOptions).length > 0) {


      clearInterval(timerInterval);



      const data = {
        quiz_id: Object.keys(selectedOptions),
        studentAnswer: Object.values(selectedOptions),
        student_id: studentId,
        student_name: studentName
      };
      console.log('data', data)
      axiosInstance
        .post(`result/check`, data)
        .then((response) => {
          console.log("Quiz submitted:", response.data);
          let score: number = response.data.percentage
          const studentResultData = { student_quiz_id: studentId, student_quiz_name: quiz_category_name, student_quiz_marks: score, student_name: studentName }
          axiosInstance
            .post(`result/student-score`, studentResultData).then(() => {
              Swal.fire("Quiz Submitted", `You have successfully submitted the quiz.`, "success");
              nevigate('/user/dashboard')
            }).catch(() => {

            })
        })
        .catch((error) => {
          console.error("Quiz submission failed:", error);
          Swal.fire("Error", "There was a problem submitting your quiz.", "error");
        });
    } else {
      Swal.fire("No Answer", "Please select at least one option before submitting.", "error");
    }
  };

  const StartQuiz = () => {
    shwQuestion;
    Swal.fire("Time start", "", "success");
    setStart(true);
    setTime(600); // Set the time to 10 minutes (600 seconds)

    // Start the timer when quiz begins
    timerInterval = setInterval(() => {
      setTime((prevTime) => {
        if (prevTime === 0) {
          clearInterval(timerInterval); // Clear the timer when it hits 0

          Swal.fire("Time's up", "The quiz time has expired. Submitting your answers.", "info");
          return prevTime;
        }
        return prevTime - 1;
      });
    }, 1000);
  };

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const OptionChangeFN = (questionId: string, selectedOption: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [questionId]: selectedOption,
    }));
  };

  if (isLoading) {
    return <div className="text-center mt-5">Loading quizzes...</div>;
  }

  return (
    <div className="min-h-screen items-center justify-center p-4">
      <div className="text-lg mb-4">
        <Instructions />
      </div>
      {!start && (
        <button
          onClick={StartQuiz}
          className="mt-4 w-1/4 bg-green-600  text-white py-2 px-4 rounded hover:bg-green-700 transition duration-200"
        >
          Start Quiz
        </button>
      )}

      {start && (
        <div>
          <div className="sticky  top-10 left-5 px-4 py-3 rounded-2xl bg-green-100 shadow-md inline-flex"><TbClock className='mt-1 mr-2 text-green-500' />{formatTime(time)}</div>
          {shwQuestion.map((quiz, index) => (
            <div key={quiz.quiz_id} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-4xl">
              <div className="">
                <span className="font-bold">Q. {index + 1}</span>
                <h1 className="text-lg mb-4">{quiz.question}</h1>
              </div>
              <div className="space-y-2">
                {[quiz.option1, quiz.option2, quiz.option3, quiz.option4].map((option, i) => (
                  <label
                    key={i}
                    className={` border rounded p-2 cursor-pointer ${selectedOptions[quiz.quiz_id] === option
                      ? 'bg-blue-100 border-blue-500'
                      : 'bg-white border-gray-300'
                      } ${option == 'undefined' ? 'hidden' : 'block'}`}
                  >
                    <input
                      type="radio"
                      name={`quiz-${quiz.quiz_id}`}
                      value={option}
                      checked={selectedOptions[quiz.quiz_id] === option}
                      onChange={() => OptionChangeFN(quiz.quiz_id, option)}
                      className="mr-2"
                    />
                    {option}
                  </label>
                ))}
              </div>
              <button
                onClick={() => handleSubmit(quiz.quiz_category_name)}
                className="mt-4 w-1/4 rounded-2xl fixed bottom-5 right-5 bg-blue-600 text-white py-2 px-4  hover:bg-blue-700 transition duration-200"
              >
                Submit
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuizPage;
