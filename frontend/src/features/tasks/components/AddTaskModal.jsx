import { useState } from 'react'
import { Button, Input, Modal, Select } from '@/components/ui'
import { TASK_GROUPS, TEAM_OWNERS } from '@/config/constants'
import { useCrm } from '@/hooks/useAppContexts'

const INITIAL_FORM = {
  title: '',
  group: 'today',
  dueLabel: '3:30 PM',
  company: '',
  assignee: 'Alex Carter',
  notes: '',
}

export function AddTaskModal({ open, onClose }) {
  const { addTask } = useCrm()
  const [form, setForm] = useState(INITIAL_FORM)
  const [error, setError] = useState('')

  const handleClose = () => {
    setForm(INITIAL_FORM)
    setError('')
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) {
      setError('Task title is required.')
      return
    }
    addTask(form)
    handleClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Add Task"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" form="add-task-form">
            Create Task
          </Button>
        </>
      }
    >
      <form
        id="add-task-form"
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <Input
          label="Task Title"
          placeholder="e.g. Send revised quote to Acme Corp"
          value={form.title}
          error={error}
          onChange={(e) => {
            setForm((p) => ({ ...p, title: e.target.value }))
            setError('')
          }}
          required
        />

        <div className="cl-form-grid">
          <Select
            label="Section"
            size="lg"
            fullWidth
            value={form.group}
            options={TASK_GROUPS.map((g) => ({ value: g.id, label: g.label }))}
            onChange={(e) => {
              const nextGroup = e.target.value
              setForm((p) => ({
                ...p,
                group: nextGroup,
                dueLabel:
                  nextGroup === 'overdue'
                    ? 'Yesterday 2:00 PM'
                    : nextGroup === 'upcoming'
                      ? 'Tomorrow'
                      : '3:30 PM',
              }))
            }}
          />
          <Input
            label="Due Time / Label"
            placeholder="e.g. 3:30 PM or Tomorrow"
            value={form.dueLabel}
            onChange={(e) =>
              setForm((p) => ({ ...p, dueLabel: e.target.value }))
            }
          />
        </div>

        <div className="cl-form-grid">
          <Input
            label="Related Company"
            placeholder="e.g. Acme Corp"
            value={form.company}
            onChange={(e) =>
              setForm((p) => ({ ...p, company: e.target.value }))
            }
          />
          <Select
            label="Assignee"
            size="lg"
            fullWidth
            value={form.assignee}
            options={TEAM_OWNERS}
            onChange={(e) =>
              setForm((p) => ({ ...p, assignee: e.target.value }))
            }
          />
        </div>

        <Input
          label="Notes"
          multiline
          placeholder="Call agenda or follow-up notes..."
          value={form.notes}
          onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
        />
      </form>
    </Modal>
  )
}
