import React, { useState, useEffect } from 'react';
import LogoImg from '../assets/image/Logo.png';
import Swal from 'sweetalert2';
import { FiMenu, FiX } from "react-icons/fi";
import { MdOutlineManageAccounts } from "react-icons/md";
import { NavLink, useNavigate } from 'react-router-dom';

const Navigationbar: React.FC = () => {
    const navigator = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [role, setRole] = useState<string | null>(null);

    const toggleMenu = () => setMenuOpen(!menuOpen);

    const Logout = () => {
        const currentPath = location.pathname;

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert to this page!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Logout!"
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire("Logged Out!", "", "success");
                localStorage.clear();
                navigator('/');
            } else {
                navigator(currentPath);
            }
        });
    };

    useEffect(() => {
        const UserRole = localStorage.getItem('role');
        setRole(UserRole);
    }, []);

    return (
        <nav className="w-full bg-white sticky top-0 right-0 z-50 shadow-lg px-4 border-b-gray-600">

            <div className="flex justify-between items-center h-16">
                <img src={LogoImg} alt="Logo" className="h-10 object-contain" />

                {!role && (
                    <div className="hidden md:flex space-x-8">
                        loading...
                    </div>
                )}
                {/* Desktop Links */}
                {role == 'admin' && (
                    <div className="hidden md:flex space-x-8">
                        <NavLink
                            to="/admin/dashboard"
                            className={({ isActive }) => isActive ? "text-lg font-medium flex items-center space-x-2 text-orange-600" : "text-lg font-medium flex items-center space-x-2 text-gray-900"
                            }
                        >
                            <span>Dashboard</span>
                        </NavLink>
                        <NavLink
                            to="/admin/manage-users"
                            className={({ isActive }) => isActive ? "text-lg font-medium flex items-center space-x-2 text-orange-600" : "text-lg font-medium flex items-center space-x-2 text-gray-900"
                            }
                        >
                            <MdOutlineManageAccounts />
                            <span>Manage users</span>
                        </NavLink>


                        <NavLink
                            to="/admin/quizzes"
                            className={({ isActive }) => isActive ? "text-lg font-medium flex items-center space-x-2 text-orange-600" : "text-lg font-medium flex items-center space-x-2 text-gray-900"
                            }
                        >

                            <span> Quizzes</span>
                        </NavLink>
                        <div
                            onClick={Logout}
                            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-2xl text-white flex items-center cursor-pointer"
                        >

                            <span>Logout</span>
                        </div>
                    </div>
                )}

                {role == 'user' && (
                    <div className="hidden md:flex space-x-8">
                        <NavLink
                            to="/user/dashboard"
                            className={({ isActive }) => isActive ? "text-lg font-medium flex items-center space-x-2 text-orange-600" : "text-lg font-medium flex items-center space-x-2 text-gray-900"
                            }
                        >
                            <span>Dashboard</span>
                        </NavLink>

                        <NavLink
                            to="/user/quizzes"
                            className={({ isActive }) => isActive ? "text-lg font-medium flex items-center space-x-2 text-orange-600" : "text-lg font-medium flex items-center space-x-2 text-gray-900"
                            }
                        >

                            <span> quizzes</span>
                        </NavLink>
                        <div
                            onClick={Logout}
                            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-2xl text-white flex items-center cursor-pointer"
                        >

                            <span>Logout</span>
                        </div>
                    </div>
                )}


                {/* Mobile Toggle */}

                <button onClick={toggleMenu} className="md:hidden text-2xl">
                    {menuOpen ? <FiX /> : <FiMenu />}
                </button>

            </div>

            {/* Mobile Menu */}
            {menuOpen && role === 'admin' && (
                <div className="md:hidden flex flex-col space-y-4 mt-2 pb-4">



                    <NavLink
                        to="/admin/dashboard"
                        className={({ isActive }) => isActive ? "text-lg font-medium flex items-center space-x-2 text-orange-600" : "text-lg font-medium flex items-center space-x-2 text-gray-900"
                        }
                    >
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink
                        to="/admin/quizzes"
                        className={({ isActive }) => isActive ? "text-lg font-medium flex items-center space-x-2 text-orange-600" : "text-lg font-medium flex items-center space-x-2 text-gray-900"
                        }
                    >
                        <span> quizzes</span>
                    </NavLink>
                    <div
                        onClick={Logout}
                        className="text-lg font-medium text-gray-900 flex items-center space-x-2 cursor-pointer"
                    >
                        <span>Logout</span>
                    </div>
                </div>
            )}

            {menuOpen && role === 'user' && (
                <div className="md:hidden flex flex-col space-y-4 mt-2 pb-4">



                    <NavLink
                        to="/user/dashboard"
                        className={({ isActive }) => isActive ? "text-lg font-medium flex items-center space-x-2 text-orange-600" : "text-lg font-medium flex items-center space-x-2 text-gray-900"
                        }
                    >
                        <span>Dashboard</span>
                    </NavLink>


                    <NavLink
                        to="/user/quizzes"
                        className={({ isActive }) => isActive ? "text-lg font-medium flex items-center space-x-2 text-orange-600" : "text-lg font-medium flex items-center space-x-2 text-gray-900"
                        }
                    >
                        <span>quizzes</span>
                    </NavLink>
                    <div
                        onClick={Logout}
                        className="text-lg font-medium text-gray-900 flex items-center space-x-2 cursor-pointer"
                    >
                        <span>Logout</span>
                    </div>
                </div>
            )}






        </nav>
    );
};

export default Navigationbar;
