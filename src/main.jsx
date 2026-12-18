import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Layout from './Layout.jsx'
import LandingPage from './components/LandingPage.jsx'
import Login from './components/Login.jsx'
import Signup from './components/Signup.jsx'
import MyVotes from './Pages/MyVotes.jsx'
import { VotesProvider } from './context/VotesContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import Feed from './Pages/Feed.jsx'
import PromiseDetail from './Pages/PromiseDetail.jsx'
import StatePage from './Pages/StatePage.jsx'
import StatesPage from './Pages/StatesPage.jsx'
import Compare from './Pages/Compare.jsx'
import Tracker from './Pages/Tracker.jsx'
import About from './Pages/About.jsx'
import { DataProvider } from './context/DataContext.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      {path: '/', element: <LandingPage/>},
      {path: '/logIn', element: <Login/>},
      {path: '/signup', element: <Signup/>},
      {path: '/my-votes', element: <MyVotes/>},
      {path: '/feed', element: <Feed/>},
      {path: '/promise/:id', element: <PromiseDetail/>},
      {path: '/states', element: <StatesPage/>},
      {path: '/state/:stateSlug', element: <StatePage/>},
      {path: '/compare', element: <Compare/>},
      {path: '/tracker', element: <Tracker/>},
      {path: '/about', element: <About/>},
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <VotesProvider>
            <RouterProvider router={router}/>
          </VotesProvider>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
)
