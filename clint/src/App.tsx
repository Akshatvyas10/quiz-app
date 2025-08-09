import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import VisitorLayout from './Layout/VisitorLayout'
import NotProtected from './ProtectedRoutes/NotProtected'
import LoginPage from './Pages/LoginPage'
import SignupPage from './Pages/SignupPage'
import PageNotFound from './Pages/PageNotFound'
import { ToastContainer } from 'react-toastify'
import AuthLayout from './Layout/AuthLayout'
import ProtectedRouter from './ProtectedRoutes/ProtectedRouter'
import { Provider } from 'react-redux';
import HomePage from './Pages/HomePage'
import ManageUser from './components/Admin Routs/ManageUser'
import CreateQuiz from './components/Admin Routs/CreateQuiz'
import ShowQuiz from './components/ShowQuiz'
import { store } from './Redux/Store/Store'
import QuizPage from './components/PlayQuiz'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ShowQuizUser from './components/User Rrouts/ShowQuizUser'

const Router = createBrowserRouter([
  {
    path: '/',
    element: <NotProtected children={<VisitorLayout />} />,
    children: [
      {
        path: '',
        element: <LoginPage />
      },
      {
        path: 'signup',
        element: <SignupPage />
      }
    ]
  },
  {
    path: '/admin/',
    element: <ProtectedRouter children={<AuthLayout />} />,
    children: [
      {
        path: 'dashboard',
        element: <HomePage />
      },
      {
        path: 'manage-users',
        element: <ManageUser />
      },
      {
        path: 'create-quizzes',
        element: <CreateQuiz />
      },
      {
        path: 'quizzes',
        element: <ShowQuiz />
      },
      {
        path: 'play/:id',
        element: <QuizPage />
      }


    ]
  },
  {
    path: '/user/',
    element: <ProtectedRouter children={<AuthLayout />} />,
    children: [
      {
        path: 'dashboard',
        element: <HomePage />
      },
      {
        path: 'quizzes',
        element: <ShowQuiz />
      },
      {
        path: 'play/:id',
        element: <QuizPage />
      }

    ]
  },
  {
    path: '*',
    element: <PageNotFound />
  }
])

const App: React.FC = () => {
  const queryClient = new QueryClient()
  return (
    <div>
      <QueryClientProvider client={queryClient}>

        <Provider store={store}  >
          <ToastContainer />
          <RouterProvider router={Router} />
        </Provider >
      </QueryClientProvider>
    </div>
  )
}

export default App