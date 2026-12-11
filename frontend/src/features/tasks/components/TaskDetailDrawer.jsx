import { useState } from 'react'
import { Button, Drawer, Input, Select } from '@/components/ui'
import { TASK_GROUPS, TEAM_OWNERS } from '@/config/constants'
import { useCrm } from '@/hooks/useAppContexts'

function TaskDetailContent({ task, onClose }) {
  const { updateTask, deleteTask } = useCrm()
  const [form, setForm] = useState(() => ({ ...task }))

  const handleSave = (event) => {
    event.preventDefault()
    updateTask(task.id, form)
    onClose()
  }

  const handleDelete = () => {
    deleteTask(task.id)
    onClose()
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title="Task Details"
      subtitle={task.company || 'General follow-up'}
      footer={
        <>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            Delete
          </Button>
          <div className="cl-drawer__actions">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" form="edit-task-form" size="sm">
              Save changes
            </Button>
          </div>
        </>
      }
    >
      <form
        id="edit-task-form"
        onSubmit={handleSave}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <Input
          label="Title"
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          required
        />
        <div className="cl-form-grid">
          <Select
            label="Section"
            size="lg"
            fullWidth
            value={form.group}
            options={TASK_GROUPS.map((g) => ({ value: g.id, label: g.label }))}
            onChange={(e) => setForm((p) => ({ ...p, group: e.target.value }))}
          />
          <Input
            label="Due Label"
            value={form.dueLabel}
            onChange={(e) =>
              setForm((p) => ({ ...p, dueLabel: e.target.value }))
            }
          />
        </div>
        <div className="cl-form-grid">
          <Input
            label="Company"
            value={form.company || ''}
            onChange={(e) =>
              setForm((p) => ({ ...p, company: e.target.value }))
            }
          />
          <Select
            label="Assignee"
            size="lg"
            fullWidth
            value={form.assignee || 'Alex Carter'}
            options={TEAM_OWNERS}
            onChange={(e) =>
              setForm((p) => ({ ...p, assignee: e.target.value }))
            }
          />
        </div>
        <Input
          label="Notes"
          multiline
          value={form.notes || ''}
          onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
        />
      </form>
    </Drawer>
  )
}

export function TaskDetailDrawer({ task, onClose }) {
  if (!task) return null
  return <TaskDetailContent key={task.id} task={task} onClose={onClose} />
}
