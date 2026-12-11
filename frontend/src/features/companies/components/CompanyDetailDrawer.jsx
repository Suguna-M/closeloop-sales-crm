import { useState } from 'react'
import { Badge, Button, Drawer, Input } from '@/components/ui'
import { useCrm } from '@/hooks/useAppContexts'
import { formatCurrency } from '@/utils/formatters'

function CompanyDetailContent({ company, onClose }) {
  const { deals, updateCompany, deleteCompany } = useCrm()
  const [form, setForm] = useState(() => ({ ...company }))

  const linkedDeals = deals.filter(
    (d) => d.company.toLowerCase() === company.name.toLowerCase(),
  )

  const handleSave = (event) => {
    event.preventDefault()
    updateCompany(company.id, form)
    onClose()
  }

  const handleDelete = () => {
    deleteCompany(company.id)
    onClose()
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title={company.name}
      subtitle={`${company.industry} · ${company.location}`}
      footer={
        <>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            Delete
          </Button>
          <div className="cl-drawer__actions">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" form="edit-company-form" size="sm">
              Save changes
            </Button>
          </div>
        </>
      }
    >
      <form
        id="edit-company-form"
        onSubmit={handleSave}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <Input
          label="Company Name"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          required
        />
        <div className="cl-form-grid">
          <Input
            label="Industry"
            value={form.industry}
            onChange={(e) =>
              setForm((p) => ({ ...p, industry: e.target.value }))
            }
          />
          <Input
            label="Size"
            value={form.size}
            onChange={(e) => setForm((p) => ({ ...p, size: e.target.value }))}
          />
        </div>
        <div className="cl-form-grid">
          <Input
            label="Location"
            value={form.location}
            onChange={(e) =>
              setForm((p) => ({ ...p, location: e.target.value }))
            }
          />
          <Input
            label="Website"
            value={form.website}
            onChange={(e) =>
              setForm((p) => ({ ...p, website: e.target.value }))
            }
          />
        </div>
        <Input
          label="Primary Contact"
          value={form.primaryContact}
          onChange={(e) =>
            setForm((p) => ({ ...p, primaryContact: e.target.value }))
          }
        />
      </form>

      <div style={{ marginTop: '8px' }}>
        <h3
          style={{
            fontSize: '13.5px',
            fontWeight: 600,
            marginBottom: '10px',
          }}
        >
          Associated Deals ({linkedDeals.length})
        </h3>
        {linkedDeals.length === 0 ? (
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
            No deals linked to this company yet.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {linkedDeals.map((deal) => (
              <div
                key={deal.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-surface-subtle)',
                  fontSize: '13px',
                }}
              >
                <span className="tabular-nums" style={{ fontWeight: 500 }}>
                  {formatCurrency(deal.value)}
                </span>
                <Badge
                  variant={
                    deal.stage === 'Won'
                      ? 'primary'
                      : deal.stage === 'Lost'
                        ? 'danger'
                        : 'lavender-soft'
                  }
                >
                  {deal.stage}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </Drawer>
  )
}

export function CompanyDetailDrawer({ company, onClose }) {
  if (!company) return null
  return (
    <CompanyDetailContent key={company.id} company={company} onClose={onClose} />
  )
}
