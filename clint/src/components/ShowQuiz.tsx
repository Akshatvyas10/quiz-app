import React from 'react';
import { axiosInstance } from '../Interceptor/AxiosInterceptor';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useQuery, useMutation } from '@tanstack/react-query';
import { CiBellOn, CiBellOff } from "react-icons/ci";
import ShowQuizCard from './Card/ShowQuizCard';

interface QuizInterface {
  quiz_category_id: string;
  quiz_category_name: string;
  quiz_category_Details: string;
  created_at: string;
  status: boolean;
}

const ShowQuiz: React.FC = () => {
  const user_id = localStorage.getItem('user_id');
  const role = localStorage.getItem('role');
  const navigate = useNavigate();

  const fetchQuizzes = async (): Promise<QuizInterface[]> => {
    const endpoint = role === 'admin' ? `quiz/show-admin-quiz/${user_id}` : `quiz/quiz/${user_id}`;
    const { data } = await axiosInstance.get(endpoint);
    return data.data;
  };

  const { data: quizzes = [], isLoading, refetch } = useQuery<QuizInterface[]>({
    queryKey: ['quizzes', user_id, role],
    queryFn: fetchQuizzes,
    staleTime:1000,
    enabled: !!user_id && !!role,
  });

  const statusMutation = useMutation({
    mutationFn: (params: { quiz_category_id: string; status: boolean }) =>
      axiosInstance.put(`quiz/update-status/${user_id}`, params),
    onSuccess: () => {
      refetch();
    },
  });

  const handlePlayGame = (id: string, quizDetail: string) => {
    Swal.fire({
      title: "Welcome! Ready to begin?",
      text: "Please read the instructions carefully before you begin.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Start Quizzes!"
    }).then((result) => {
      if (result.isConfirmed) {
        navigate(`/admin/play/${id}`);
        console.log(quizDetail);
      } else {
        localStorage.removeItem('QuizDetail');
      }
    });
  };

  const handleStatusToggle = (quiz_category_id: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    Swal.fire({
      title: "Are you sure?",
      text: `Do you want to ${newStatus ? "activate" : "deactivate"} this quiz?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: newStatus ? "Activate" : "Deactivate"
    }).then((result) => {
      if (result.isConfirmed) {
        statusMutation.mutate({ quiz_category_id, status: newStatus });
      }
    });
  };



  if (isLoading) {
    return <div className="text-center mt-5">Loading quizzes...</div>;
  }

  return (
    <div>
      {role === 'admin' && (
        <button
          className="fixed top-18 z-10 right-5 bg-purple-600 hover:bg-purple-700 text-xl cursor-alias text-white font-semibold px-4 py-1 rounded-xl"
          onClick={() => navigate('/admin/create-quizzes')}
        >
          Create Quizzes
        </button>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mx-16 md:mx-4 mt-14">
        {quizzes.map((quiz: QuizInterface) => (
    <div key={quiz.quiz_category_id} className="border-2 relative bg-blue-200 hover:scale-105 duration-700">
      <ShowQuizCard
        PlayGame={() => handlePlayGame(quiz.quiz_category_name, quiz.quiz_category_Details)}
        QuizName={quiz.quiz_category_name}
        Detail={quiz.quiz_category_Details}
      />
      {role === 'admin' && (
        <button
          className={`font-semibold absolute bottom-86 right-2 ${quiz.status ? 'bg-green-400' : 'bg-red-200'} cursor-pointer px-3 py-1 rounded-xl`}
          onClick={() => handleStatusToggle(quiz.quiz_category_id, quiz.status)}
        >
          {quiz.status ? <CiBellOn /> : <CiBellOff />}
        </button>
      )}
    </div>
  ))}
      </div>
    </div>
  );
};

export default ShowQuiz;
