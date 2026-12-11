import { Card } from '@/components/ui'
import { TaskItem } from './TaskItem'
import './TaskGroupCard.css'

export function TaskGroupCard({
  title,
  isOverdue = false,
  tasks,
  onToggleTask,
  onSelectTask,
}) {
  return (
    <Card>
      <h2
        className={`cl-task-group__title ${isOverdue ? 'cl-task-group__title--overdue' : ''}`.trim()}
      >
        {title}
      </h2>

      {tasks.length === 0 ? (
        <p className="cl-task-group__empty">No tasks in this section.</p>
      ) : (
        <div className="cl-task-group__list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggleTask}
              onSelect={onSelectTask}
            />
          ))}
        </div>
      )}
    </Card>
  )
}
