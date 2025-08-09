import React from 'react';
import { Link } from 'react-router-dom';
import { axiosInstance } from '../../Interceptor/AxiosInterceptor';
import { format } from 'date-fns';
import { useQuery } from '@tanstack/react-query';


interface quizResultInterface {
    quiz_result_id: string
    student_quiz_id: string,
    student_quiz_name: string,
    student_quiz_marks: string,
    status: string,
    created_at: string,
    attempt: number,
    student_name: string
}
const UserDashboard: React.FC = () => {

    const user_id = localStorage.getItem('user_id')
    const { data: showResult = [], isLoading, } = useQuery<quizResultInterface[]>({
        queryKey: ['quizzes', user_id],
        queryFn: async () => {
            const { data } = await axiosInstance.get(`result/student-result/${user_id}`);
            return data.data;
        },

    });

    if (isLoading) {
        return (<div className="text-center mt-5">Loading Records...</div>)
    }
    return (
        <div className="p-6  min-h-screen">
            <header className="text-3xl font-bold mb-6 text-center"></header>

            {/* Stats Section */}


            {/* Recent Quizzes Section */}
            <div className="bg-white p-6 rounded shadow mb-8">
                <h3 className="text-xl font-semibold mb-4 border-b-2">Recent Quizzes</h3>
                <ul>
                    <li className="flex justify-between border-b py-2 font-bold">
                        <span className='w-1/3'>Quiz Name </span>
                        <span>Score</span>
                        <span className="">Time Of submission </span>
                    </li>
                    {showResult.map((quiz, index) => (
                        <li key={index + 1} className="flex justify-between border-b py-2">
                            <span className='w-1/3 uppercase'>{quiz.student_quiz_name}</span>
                            <span>{quiz.student_quiz_marks}%</span>
                            <span className="text-gray-500 text-sm">{format(quiz.created_at, 'dd/MM/yyyy HH:mm:ss')}</span>
                        </li>

                    ))}
                    {showResult.length <= 0 && <span className="text-gray-500  text-xl font-bold"> No Data Found...</span>}
                </ul>
            </div>

            {/* CTA Button */}
            <div className="text-center fixed right-5 bottom-10">
                <Link to={'/user/quizzes'} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
                    Start New Quiz
                </Link>
            </div>
        </div>
    );
};

export default UserDashboard;
