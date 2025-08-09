import React from 'react';
import { axiosInstance } from '../../Interceptor/AxiosInterceptor';
import { Link } from 'react-router-dom';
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
// interface count{
//     ActiveQuiz :number;
//     ActiveUser :number
// }
const AdminDashboard: React.FC = () => {
    
    const user_id = localStorage.getItem('user_id')
    const name = localStorage.getItem('name')
    const FetchData =async()=>{
        try {
            const response = await axiosInstance.get('/dashboard/active-user&quiz-count');
            return response.data;
          } catch (error) {
            console.error('Failed to fetch active quiz/user count:', error);
            return { ActiveQuiz: 0, ActiveUser: 0 };
          }
    }
       const {data:total = []} = useQuery({
        queryKey:['activecount'],
        queryFn:FetchData,
        staleTime:20000
     
       })

    const { data: showResult = [], isLoading, } = useQuery<quizResultInterface[]>({
        queryKey: ['quizzes', user_id],
        queryFn: async () => {
            const { data } = await axiosInstance.get(`result/show-result/${user_id}`);
            return data.data;
        },
        staleTime:20000

    });

  
    if (isLoading) {
        return (<div className="text-center mt-5">Loading Records...</div>)
    }
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <header className="text-2xl font-bold text-center mb-8">"Welcome back, {name}! Here's your dashboard."</header>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 justify-evenly sm:grid-cols-2 gap-6 mb-10">
                <Link to={'/admin/create-quizzes'} className="bg-white p-5 rounded shadow text-center">
                    <h2 className="text-gray-600 font-medium">Total Quizzes</h2>
                    <p className="text-2xl text-blue-600 font-bold">{total.ActiveQuiz}</p>
                </Link>
                <Link to={'/admin/manage-users'} className="bg-white p-5 rounded shadow text-center">
                    <h2 className="text-gray-600 font-medium">Total Users</h2>
                    <p className="text-2xl text-green-600 font-bold">{total.ActiveUser}</p>
                </Link>

            </div>

            {/* Recent Submissions  */}
            <div className="bg-white p-6 rounded shadow mb-10">
                <h3 className="text-xl font-semibold mb-4">Recent Quiz Submissions</h3>
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b">
                            <th className="py-2">User</th>
                            <th className="py-2">Quiz</th>
                            <th className="py-2">Score</th>
                            {/* <th className="py-2">Grade</th> */}
                            <th className="py-2">Date</th>
                            <th className="py-2">Attempt</th>
                        </tr>
                    </thead>
                    <tbody>
                        {showResult.map((data) => (
                            <tr key={data.quiz_result_id} className="border-b hover:bg-gray-50">
                                <td className="py-2 uppercase">{data.student_name}</td>
                                <td className="py-2">{data.student_quiz_name}</td>
                                <td className="py-2">{data.student_quiz_marks}%</td>
                                {/* <th className="py-2">{data.status}</th> */}
                                <td className="py-2 text-sm text-gray-500">{format(data.created_at, 'dd/MM/yyyy HH:mm:ss')}</td>
                                <th className="py-2">In {data.attempt} Attempt</th>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>


            <div className="text-center fixed right-5 bottom-10">
                <Link to={'/admin/create-quizzes'} className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
                    + Create New Quiz
                </Link>
            </div>
        </div>
    );
};

export default AdminDashboard;

