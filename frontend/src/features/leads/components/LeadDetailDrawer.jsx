import { useState } from 'react'
import { Badge, Button, Drawer, Input, Select } from '@/components/ui'
import {
  LEAD_SOURCES,
  LEAD_STATUSES,
  ROUTES,
  TEAM_OWNERS,
} from '@/config/constants'
import { useCrm, useRouter } from '@/hooks/useAppContexts'
import { getScoreVariant } from '@/utils/formatters'

function LeadDetailContent({ lead, onClose }) {
  const { updateLead, deleteLead, convertLeadToDeal } = useCrm()
  const { navigate } = useRouter()
  const [form, setForm] = useState(() => ({
    ...lead,
    score: String(lead.score),
  }))

  const handleSave = (event) => {
    event.preventDefault()
    updateLead(lead.id, {
      ...form,
      score: Math.max(0, Math.min(100, Number(form.score) || 0)),
    })
    onClose()
  }

  const handleConvert = () => {
    const deal = convertLeadToDeal(lead, 120000)
    onClose()
    navigate(ROUTES.PIPELINE, { openDealId: deal.id })
  }

  const handleDelete = () => {
    deleteLead(lead.id)
    onClose()
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title={lead.name}
      subtitle={`${lead.company} · Last contact ${lead.lastContact}`}
      footer={
        <>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            Delete
          </Button>
          <div className="cl-drawer__actions">
            <Button variant="secondary" size="sm" onClick={handleConvert}>
              Convert to Deal
            </Button>
            <Button type="submit" form="edit-lead-form" size="sm">
              Save changes
            </Button>
          </div>
        </>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Badge variant={getScoreVariant(form.score)} shape="score">
          Score {form.score}
        </Badge>
        <Badge
          variant={form.status === 'Qualified' ? 'lavender-soft' : 'subtle'}
        >
          {form.status}
        </Badge>
      </div>

      <form
        id="edit-lead-form"
        onSubmit={handleSave}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <Input
          label="Full Name"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          required
        />
        <Input
          label="Company"
          value={form.company}
          onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
          required
        />
        <div className="cl-form-grid">
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          />
          <Input
            label="Phone"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
          />
        </div>
        <div className="cl-form-grid">
          <Select
            label="Status"
            size="lg"
            fullWidth
            value={form.status}
            options={LEAD_STATUSES}
            onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
          />
          <Input
            label="Score (0–100)"
            type="number"
            min="0"
            max="100"
            value={form.score}
            onChange={(e) => setForm((p) => ({ ...p, score: e.target.value }))}
          />
        </div>
        <div className="cl-form-grid">
          <Select
            label="Source"
            size="lg"
            fullWidth
            value={form.source}
            options={LEAD_SOURCES}
            onChange={(e) => setForm((p) => ({ ...p, source: e.target.value }))}
          />
          <Select
            label="Owner"
            size="lg"
            fullWidth
            value={form.owner}
            options={TEAM_OWNERS}
            onChange={(e) => setForm((p) => ({ ...p, owner: e.target.value }))}
          />
        </div>
        <Input
          label="Notes"
          multiline
          value={form.notes}
          onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
        />
      </form>
    </Drawer>
  )
}

export function LeadDetailDrawer({ lead, onClose }) {
  if (!lead) return null
  return <LeadDetailContent key={lead.id} lead={lead} onClose={onClose} />
}
