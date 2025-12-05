import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import LoginForm from '../components/LoginForm.jsx'
import PoliticConfidential from '../components/PoliticConfidential.jsx'
import ForgotPasswordForm from '../components/ForgotPasswordForm.jsx'
import Welcome from '../components/Welcome.jsx'
import PrivacyPolicy from '../components/PrivacyPolicy.jsx'

function App() {
   const router = createBrowserRouter([
    {
      path: '/',
      element: <Welcome />, 
    },
    {
      path: '/login',
      element: <LoginForm/>,
    },
    {
      path: '/login/loginUp',
      element: <PoliticConfidential/>,
    },
    {
      path: '/forgotPassword',
      element: <ForgotPasswordForm/>, 
    },
    {
      path: '/privacy-policy',
      element: <PrivacyPolicy/>, 
    },
  ])
  return(
    <div className="min-h-screen w-full">
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App
