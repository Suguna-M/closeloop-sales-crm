import { Badge, Checkbox } from '@/components/ui'
import './TaskItem.css'

export function TaskItem({ task, onToggle, onSelect }) {
  const isOverdue = task.group === 'overdue' && !task.completed

  return (
    <div className="cl-task-row">
      <div className="cl-task-row__left">
        <Checkbox
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          ariaLabel={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <button
          type="button"
          className={`cl-task-row__title-btn ${task.completed ? 'cl-task-row__title-btn--done' : ''}`.trim()}
          onClick={() => onSelect(task)}
        >
          {task.title}
        </button>
      </div>

      {isOverdue ? (
        <Badge variant="danger">{task.dueLabel}</Badge>
      ) : (
        <span className="cl-task-row__due">{task.dueLabel}</span>
      )}
    </div>
  )
}
