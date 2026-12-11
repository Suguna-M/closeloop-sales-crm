import { Badge, Card } from '@/components/ui'
import { ROUTES } from '@/config/constants'
import { useRouter } from '@/hooks/useAppContexts'
import './FollowUpsCard.css'

const GROUP_PRIORITY = { overdue: 0, today: 1, upcoming: 2 }

export function FollowUpsCard({ tasks }) {
  const { navigate } = useRouter()

  const activeTasks = [...tasks]
    .filter((t) => !t.completed)
    .sort((a, b) => GROUP_PRIORITY[a.group] - GROUP_PRIORITY[b.group])
    .slice(0, 4)

  return (
    <Card>
      <div className="cl-followups__header">
        <h2 className="cl-followups__title">Follow-ups</h2>
      </div>

      {activeTasks.length === 0 ? (
        <p className="cl-followups__empty">All follow-ups completed.</p>
      ) : (
        <div className="cl-followups__list">
          {activeTasks.map((task) => (
            <button
              key={task.id}
              type="button"
              className="cl-followups__item"
              onClick={() => navigate(ROUTES.TASKS)}
            >
              <span className="cl-followups__text">{task.title}</span>
              {task.group === 'overdue' ? (
                <Badge variant="danger">Overdue</Badge>
              ) : (
                <span className="cl-followups__due">
                  {task.group === 'today'
                    ? `Today ${task.dueLabel}`
                    : task.dueLabel}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </Card>
  )
}
