import { Avatar, EmptyState } from '@/components/ui'
import { getInitials } from '@/utils/formatters'

export function ContactsTable({ contacts, onSelectContact }) {
  if (contacts.length === 0) {
    return (
      <div className="cl-table-card">
        <EmptyState
          title="No contacts found"
          description="Add a new contact or clear your search filter."
        />
      </div>
    )
  }

  return (
    <div className="cl-table-card">
      <div className="cl-table-scroll">
        <table className="cl-table">
          <thead>
            <tr>
              <th>Contact</th>
              <th>Role</th>
              <th>Company</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr
                key={contact.id}
                onClick={() => onSelectContact(contact)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectContact(contact)
                  }
                }}
              >
                <td className="cl-table__primary-cell">
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <Avatar initials={getInitials(contact.name)} size="sm" />
                    <span>{contact.name}</span>
                  </div>
                </td>
                <td>{contact.role}</td>
                <td className="cl-table__company-cell">{contact.company}</td>
                <td>{contact.email}</td>
                <td className="tabular-nums">{contact.phone}</td>
                <td>{contact.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
