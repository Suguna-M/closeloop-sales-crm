import { useMemo, useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui'
import { AddTaskModal } from '@/features/tasks/components/AddTaskModal'
import { TaskDetailDrawer } from '@/features/tasks/components/TaskDetailDrawer'
import { TaskGroupCard } from '@/features/tasks/components/TaskGroupCard'
import { useCrm } from '@/hooks/useAppContexts'
import './TasksPage.css'

export function TasksPage() {
  const { tasks, globalSearch, toggleTaskComplete } = useCrm()
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [selectedTaskId, setSelectedTaskId] = useState(null)

  const filteredTasks = useMemo(() => {
    const query = globalSearch.trim().toLowerCase()
    if (!query) return tasks
    return tasks.filter((task) =>
      `${task.title} ${task.company || ''} ${task.dueLabel}`
        .toLowerCase()
        .includes(query),
    )
  }, [tasks, globalSearch])

  const overdueTasks = filteredTasks.filter((t) => t.group === 'overdue')
  const todayTasks = filteredTasks.filter((t) => t.group === 'today')
  const upcomingTasks = filteredTasks.filter((t) => t.group === 'upcoming')

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId) || null,
    [tasks, selectedTaskId],
  )

  return (
    <div>
      <PageHeader
        title="Tasks"
        actions={
          <Button onClick={() => setAddModalOpen(true)}>+ Add Task</Button>
        }
      />

      <div className="cl-tasks-stack">
        <TaskGroupCard
          title="Overdue"
          isOverdue
          tasks={overdueTasks}
          onToggleTask={toggleTaskComplete}
          onSelectTask={(task) => setSelectedTaskId(task.id)}
        />
        <TaskGroupCard
          title="Today"
          tasks={todayTasks}
          onToggleTask={toggleTaskComplete}
          onSelectTask={(task) => setSelectedTaskId(task.id)}
        />
        <TaskGroupCard
          title="Upcoming"
          tasks={upcomingTasks}
          onToggleTask={toggleTaskComplete}
          onSelectTask={(task) => setSelectedTaskId(task.id)}
        />
      </div>

      <AddTaskModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />

      <TaskDetailDrawer
        task={selectedTask}
        onClose={() => setSelectedTaskId(null)}
      />
    </div>
  )
}
