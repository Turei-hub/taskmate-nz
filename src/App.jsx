import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Home from './pages/Home'
import BrowseTasks from './pages/BrowseTasks'
import PostTask from './pages/PostTask'
import TaskDetail from './pages/TaskDetail'
import Profile from './pages/Profile'
import Auth from './pages/Auth'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<BrowseTasks />} />
        <Route path="/tasks/:id" element={<TaskDetail />} />
        <Route path="/post-task" element={<PostTask />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </BrowserRouter>
  )
}
