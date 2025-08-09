import React from 'react'
import { axiosInstance } from '../../Interceptor/AxiosInterceptor'
import Swal from 'sweetalert2'
import { useMutation, useQuery } from '@tanstack/react-query'

interface usersdetail {
    user_id: string, user_name: string, email: string, user_role: string, created_at: string
}
const ManageUser: React.FC = () => {
    const user_id = localStorage.getItem('user_id');

    const { data: users = [], isLoading, refetch } = useQuery<usersdetail[]>({
        queryKey: ['showUser'],
        queryFn: async () => {
            const { data } = await axiosInstance.get(`/user/show-all-users/${user_id}`);
            return data.data;
        },
        staleTime:20000
      
    });
   
    const deleteMutation = useMutation({
        mutationFn: (params: { id :string }) =>
                  axiosInstance.put(`/user/${params.id}`),
              onSuccess: () => {
                  refetch();
              },
    })
    const DeleteUser = (user_id: string) => {
        const id = user_id;
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert to this page!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Delete!"
        }).then((result) => {
            if (result.isConfirmed) {
                deleteMutation.mutate({ id:user_id });
                Swal.fire("Delete user!", id, "success");
              

            } else {
                Swal.fire("Not delete user!", "", "warning");
            }
        });

    }
    const UpdateUserRoleMutation = useMutation({
        mutationFn: (params: { user_role: string, user_id: string }) =>
                  axiosInstance.put(`/user/update-role`,params),
              onSuccess: () => {
                  refetch();
              },
    })
    const UpdateUserRole = (user_id: string, value: string) => {
        // const data: object = { user_role: value, user_id: user_id };
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert to this page!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Update !"
        }).then((result) => {
            if (result.isConfirmed) {
                UpdateUserRoleMutation.mutate({ user_role: value, user_id: user_id })
                Swal.fire("Updated user role!", value, "success");
            } else {
                Swal.fire("Not update user!", "", "warning");
            }
        });

    }
        if(isLoading){
            return( <div className="text-center mt-5">Loading Records...</div>)
        }
    return (
        <div className='mx-10'>

            <table className=" mt-4 w-full text-left">
                <thead>
                    <tr className="border-b">
                        <th className="py-2">s.no</th>
                        <th className="py-2">Name</th>
                        <th className="py-2">Email</th>
                        <th className="py-2">Date</th>
                        <th className="py-2">Role</th>

                        <th className="py-2">Delete User</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                            <td className="py-2">{index + 1}</td>
                            <td className="py-2">{user.user_name}</td>
                            <td className="py-2">{user.email}</td>
                            <td className="py-2 text-sm text-gray-500">{user.created_at}</td>
                            <td className="py-2 ">
                                <select
                                    value={user.user_id}
                                    onChange={(e) => UpdateUserRole(user.user_id, e.target.value)}
                                    className="px-4 py-1 cursor-pointer border rounded-2xl uppercase"
                                >
                                    <option className='rounded-2xl uppercase' value="admin">{user.user_role}</option>
                                    <option className='rounded-2xl uppercase' value={user.user_role == 'admin' ? 'user' : 'admin'}>{user.user_role == 'admin' ? 'user' : 'admin'}</option>

                                </select>
                            </td>
                            <td className="py-2 text-sm text-gray-500" onClick={() => DeleteUser(user.user_id)}><button className='px-4 py-2 bg-red-600 text-white cursor-pointer hover:bg-red-700 rounded-2xl '> Delete User</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ManageUser