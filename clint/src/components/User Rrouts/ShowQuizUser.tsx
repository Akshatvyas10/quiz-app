import React from 'react';
import blueStar from '../../assets/image/addQuiz.jpg';
import { axiosInstance } from '../../Interceptor/AxiosInterceptor';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useQuery, useMutation } from '@tanstack/react-query';
interface quizInterface {
    quiz_category_id: string;
    quiz_category_name: string;
    quiz_category_Details: string;
    created_at: string;
    status: boolean;
}

const ShowQuizUser: React.FC = () => {
    const user_id = localStorage.getItem('user_id');
    const role = localStorage.getItem('role');
    const navigate = useNavigate();


    // Fetch quiz list
    const { data: showQuiz = [], isLoading, refetch } = useQuery<quizInterface[]>({
        queryKey: ['quizzes', user_id],
        queryFn: async () => {
            const { data } = await axiosInstance.get(`quiz/quiz/${user_id}`);
            return data.data;
        },
        

    });

    const statusMutation = useMutation({
        mutationFn: (params: { quiz_category_id: string; status: boolean }) =>
            axiosInstance.put(`quiz/update-status/${user_id}`, params),
        onSuccess: () => {
            refetch();
        },
    });


    const playgame = (id: string, quizDetail: string) => {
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
                console.log(quizDetail)
                // localStorage.setItem('QuizDetail', quizDetail);
            } else {
                localStorage.removeItem('QuizDetail');
                navigate('');
            }
        });
    };

    const manageStatus = (quiz_category_id: string, currentStatus: boolean) => {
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
            {role == 'admin' && <button className='absolute top-18 z-10 right-5 bg-purple-600 hover:bg-purple-700 text-xl cursor-alias text-white font-semibold px-4 py-1 rounded-xl' onClick={() => navigate('/admin/create-quizzes')}>Create Quizzes</button>}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6  mx-16 md:mx-4 mt-14 ">
                {showQuiz.map((quiz, index) => (
                   
                                            <div key={index} className='border-2 relative bg-blue-200 hover:scale-105 duration-700 '>
                            <div
                                className="bg-cover bg-center h-96 rounded-2xl p-4 cursor-pointer bg-blue-200 flex flex-col justify-between"
                                style={{ backgroundImage: `url(${blueStar})` }}
                                onClick={() => playgame(quiz.quiz_category_name, quiz.quiz_category_Details)}
                            >
                                <h1 className="text-center text-white font-bold text-lg">{quiz.quiz_category_name}</h1>
                            </div>
                          
                        </div>
                    
                ))}
            </div>
        </div>
    );
};

export default ShowQuizUser;
