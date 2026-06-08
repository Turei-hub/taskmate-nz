import TaskCard from './TaskCard'

export default function TaskList({ tasks = [] }) {
  if (!tasks.length) {
    return <p className="text-slate-500 text-center py-12">No tasks found.</p>
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map(task => <TaskCard key={task.id} task={task} />)}
    </div>
  )
}
