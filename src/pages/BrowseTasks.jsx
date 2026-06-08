import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import TaskList from '../components/tasks/TaskList'
import Footer from '../components/layout/Footer'

export default function BrowseTasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTasks() {
      const { data } = await supabase
        .from('tasks')
        .select('*')
        .eq('status', 'open')
        .order('created_at', { ascending: false })
      setTasks(data || [])
      setLoading(false)
    }
    fetchTasks()
  }, [])

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-white mb-8">Browse Tasks</h1>
        {loading ? (
          <p className="text-slate-500">Loading tasks...</p>
        ) : (
          <TaskList tasks={tasks} />
        )}
      </div>
      <Footer />
    </div>
  )
}
