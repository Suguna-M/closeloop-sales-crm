import { useState } from 'react'
import { Button, Input, Modal } from '@/components/ui'
import { useCrm } from '@/hooks/useAppContexts'

const INITIAL_FORM = {
  name: '',
  industry: '',
  size: '100–200',
  location: '',
  website: '',
  primaryContact: '',
}

export function AddCompanyModal({ open, onClose }) {
  const { addCompany } = useCrm()
  const [form, setForm] = useState(INITIAL_FORM)
  const [error, setError] = useState('')

  const handleClose = () => {
    setForm(INITIAL_FORM)
    setError('')
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim()) {
      setError('Company name is required.')
      return
    }
    addCompany(form)
    handleClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Add Company"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" form="add-company-form">
            Create Company
          </Button>
        </>
      }
    >
      <form
        id="add-company-form"
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <div className="cl-form-grid">
          <Input
            label="Company Name"
            placeholder="e.g. Vertex Cloud"
            value={form.name}
            error={error}
            onChange={(e) => {
              setForm((p) => ({ ...p, name: e.target.value }))
              setError('')
            }}
            required
          />
          <Input
            label="Industry"
            placeholder="e.g. Enterprise Software"
            value={form.industry}
            onChange={(e) =>
              setForm((p) => ({ ...p, industry: e.target.value }))
            }
          />
        </div>
        <div className="cl-form-grid">
          <Input
            label="Company Size"
            placeholder="e.g. 200–500"
            value={form.size}
            onChange={(e) => setForm((p) => ({ ...p, size: e.target.value }))}
          />
          <Input
            label="Location"
            placeholder="e.g. New York, NY"
            value={form.location}
            onChange={(e) =>
              setForm((p) => ({ ...p, location: e.target.value }))
            }
          />
        </div>
        <div className="cl-form-grid">
          <Input
            label="Website"
            placeholder="vertexcloud.io"
            value={form.website}
            onChange={(e) =>
              setForm((p) => ({ ...p, website: e.target.value }))
            }
          />
          <Input
            label="Primary Contact"
            placeholder="e.g. Jordan Blake"
            value={form.primaryContact}
            onChange={(e) =>
              setForm((p) => ({ ...p, primaryContact: e.target.value }))
            }
          />
        </div>
      </form>
    </Modal>
  )
}
