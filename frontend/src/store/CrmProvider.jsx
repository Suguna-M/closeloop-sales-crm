import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  INITIAL_COMPANIES,
  INITIAL_CONTACTS,
  INITIAL_DEALS,
  INITIAL_LEADS,
  INITIAL_TASKS,
} from '@/data/seedData'
import { CrmContext } from '@/store/contexts'
import { formatMonthDay, formatShortDate, generateId } from '@/utils/formatters'

const CRM_STORAGE_KEY = 'closeloop_crm_state_v1'

function getInitialState() {
  try {
    const raw = localStorage.getItem(CRM_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && Array.isArray(parsed.leads) && Array.isArray(parsed.deals)) {
        return parsed
      }
    }
  } catch {
    // fall back to seed data
  }
  return {
    leads: INITIAL_LEADS,
    deals: INITIAL_DEALS,
    tasks: INITIAL_TASKS,
    contacts: INITIAL_CONTACTS,
    companies: INITIAL_COMPANIES,
  }
}

export function CrmProvider({ children }) {
  const [state, setState] = useState(getInitialState)
  const [globalSearch, setGlobalSearch] = useState('')
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    try {
      localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore storage quota errors
    }
  }, [state])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const addToast = useCallback((message, type = 'success') => {
    const id = generateId('toast')
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id))
    }, 3200)
  }, [])

  // --- Leads ---
  const addLead = useCallback(
    (payload) => {
      const newLead = {
        id: generateId('lead'),
        name: payload.name.trim(),
        email: payload.email?.trim() || '',
        phone: payload.phone?.trim() || '',
        company: payload.company.trim(),
        source: payload.source || 'Website',
        score: Math.max(0, Math.min(100, Number(payload.score) || 50)),
        owner: payload.owner || 'Alex Carter',
        lastContact: payload.lastContact || formatShortDate(new Date()),
        status: payload.status || 'New',
        notes: payload.notes?.trim() || '',
      }
      setState((prev) => ({ ...prev, leads: [newLead, ...prev.leads] }))
      addToast(`Lead "${newLead.name}" added`)
      return newLead
    },
    [addToast],
  )

  const updateLead = useCallback(
    (id, updates) => {
      setState((prev) => ({
        ...prev,
        leads: prev.leads.map((lead) =>
          lead.id === id ? { ...lead, ...updates } : lead,
        ),
      }))
      addToast('Lead updated')
    },
    [addToast],
  )

  const deleteLead = useCallback(
    (id) => {
      setState((prev) => ({
        ...prev,
        leads: prev.leads.filter((lead) => lead.id !== id),
      }))
      addToast('Lead deleted', 'info')
    },
    [addToast],
  )

  // --- Deals ---
  const addDeal = useCallback(
    (payload) => {
      const newDeal = {
        id: generateId('deal'),
        company: payload.company.trim(),
        title: payload.title?.trim() || `${payload.company.trim()} Deal`,
        value: Math.max(0, Number(payload.value) || 0),
        stage: payload.stage || 'Qualified',
        closeDate: formatMonthDay(payload.closeDate) || 'May 20',
        owner: payload.owner || 'Alex Carter',
        contact: payload.contact?.trim() || '',
        notes: payload.notes?.trim() || '',
      }
      setState((prev) => ({ ...prev, deals: [newDeal, ...prev.deals] }))
      addToast(`Deal "${newDeal.company}" added to ${newDeal.stage}`)
      return newDeal
    },
    [addToast],
  )

  const updateDeal = useCallback(
    (id, updates) => {
      setState((prev) => ({
        ...prev,
        deals: prev.deals.map((deal) =>
          deal.id === id ? { ...deal, ...updates } : deal,
        ),
      }))
      addToast('Deal updated')
    },
    [addToast],
  )

  const moveDealStage = useCallback(
    (id, targetStage) => {
      setState((prev) => {
        const existing = prev.deals.find((d) => d.id === id)
        if (!existing || existing.stage === targetStage) return prev
        return {
          ...prev,
          deals: prev.deals.map((deal) =>
            deal.id === id ? { ...deal, stage: targetStage } : deal,
          ),
        }
      })
      addToast(`Deal moved to ${targetStage}`)
    },
    [addToast],
  )

  const deleteDeal = useCallback(
    (id) => {
      setState((prev) => ({
        ...prev,
        deals: prev.deals.filter((deal) => deal.id !== id),
      }))
      addToast('Deal removed', 'info')
    },
    [addToast],
  )

  const convertLeadToDeal = useCallback(
    (lead, dealValue = 100000) => {
      const newDeal = {
        id: generateId('deal'),
        company: lead.company,
        title: `${lead.company} — ${lead.name}`,
        value: Number(dealValue) || 100000,
        stage: 'Qualified',
        closeDate: 'May 25',
        owner: lead.owner,
        contact: lead.name,
        notes: lead.notes || `Converted from lead ${lead.name}.`,
      }
      setState((prev) => ({
        ...prev,
        leads: prev.leads.map((item) =>
          item.id === lead.id ? { ...item, status: 'Qualified' } : item,
        ),
        deals: [newDeal, ...prev.deals],
      }))
      addToast(`Converted "${lead.company}" to Pipeline deal`)
      return newDeal
    },
    [addToast],
  )

  // --- Tasks ---
  const addTask = useCallback(
    (payload) => {
      const newTask = {
        id: generateId('task'),
        title: payload.title.trim(),
        group: payload.group || 'today',
        dueLabel:
          payload.dueLabel?.trim() ||
          (payload.group === 'overdue'
            ? 'Yesterday 3:00 PM'
            : payload.group === 'upcoming'
              ? 'Tomorrow'
              : '4:00 PM'),
        company: payload.company?.trim() || '',
        assignee: payload.assignee || 'Alex Carter',
        completed: false,
        notes: payload.notes?.trim() || '',
      }
      setState((prev) => ({ ...prev, tasks: [newTask, ...prev.tasks] }))
      addToast(`Task "${newTask.title}" created`)
      return newTask
    },
    [addToast],
  )

  const toggleTaskComplete = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    }))
  }, [])

  const updateTask = useCallback(
    (id, updates) => {
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((task) =>
          task.id === id ? { ...task, ...updates } : task,
        ),
      }))
      addToast('Task updated')
    },
    [addToast],
  )

  const deleteTask = useCallback(
    (id) => {
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((task) => task.id !== id),
      }))
      addToast('Task deleted', 'info')
    },
    [addToast],
  )

  // --- Contacts ---
  const addContact = useCallback(
    (payload) => {
      const newContact = {
        id: generateId('contact'),
        name: payload.name.trim(),
        role: payload.role?.trim() || 'Decision Maker',
        company: payload.company.trim(),
        email: payload.email.trim(),
        phone: payload.phone?.trim() || '',
        owner: payload.owner || 'Alex Carter',
        lastActivity: formatShortDate(new Date()),
      }
      setState((prev) => ({
        ...prev,
        contacts: [newContact, ...prev.contacts],
      }))
      addToast(`Contact "${newContact.name}" added`)
      return newContact
    },
    [addToast],
  )

  const updateContact = useCallback(
    (id, updates) => {
      setState((prev) => ({
        ...prev,
        contacts: prev.contacts.map((contact) =>
          contact.id === id ? { ...contact, ...updates } : contact,
        ),
      }))
      addToast('Contact updated')
    },
    [addToast],
  )

  const deleteContact = useCallback(
    (id) => {
      setState((prev) => ({
        ...prev,
        contacts: prev.contacts.filter((contact) => contact.id !== id),
      }))
      addToast('Contact removed', 'info')
    },
    [addToast],
  )

  // --- Companies ---
  const addCompany = useCallback(
    (payload) => {
      const newCompany = {
        id: generateId('comp'),
        name: payload.name.trim(),
        industry: payload.industry?.trim() || 'Technology',
        size: payload.size || '100–200',
        location: payload.location?.trim() || 'San Francisco, CA',
        website: payload.website?.trim() || '',
        primaryContact: payload.primaryContact?.trim() || '',
      }
      setState((prev) => ({
        ...prev,
        companies: [newCompany, ...prev.companies],
      }))
      addToast(`Company "${newCompany.name}" added`)
      return newCompany
    },
    [addToast],
  )

  const updateCompany = useCallback(
    (id, updates) => {
      setState((prev) => ({
        ...prev,
        companies: prev.companies.map((company) =>
          company.id === id ? { ...company, ...updates } : company,
        ),
      }))
      addToast('Company updated')
    },
    [addToast],
  )

  const deleteCompany = useCallback(
    (id) => {
      setState((prev) => ({
        ...prev,
        companies: prev.companies.filter((company) => company.id !== id),
      }))
      addToast('Company removed', 'info')
    },
    [addToast],
  )

  const resetDemoData = useCallback(() => {
    const fresh = {
      leads: INITIAL_LEADS,
      deals: INITIAL_DEALS,
      tasks: INITIAL_TASKS,
      contacts: INITIAL_CONTACTS,
      companies: INITIAL_COMPANIES,
    }
    setState(fresh)
    setGlobalSearch('')
    addToast('Demo data restored')
  }, [addToast])

  const value = useMemo(
    () => ({
      ...state,
      globalSearch,
      setGlobalSearch,
      toasts,
      addToast,
      dismissToast,
      addLead,
      updateLead,
      deleteLead,
      convertLeadToDeal,
      addDeal,
      updateDeal,
      moveDealStage,
      deleteDeal,
      addTask,
      toggleTaskComplete,
      updateTask,
      deleteTask,
      addContact,
      updateContact,
      deleteContact,
      addCompany,
      updateCompany,
      deleteCompany,
      resetDemoData,
    }),
    [
      state,
      globalSearch,
      toasts,
      addToast,
      dismissToast,
      addLead,
      updateLead,
      deleteLead,
      convertLeadToDeal,
      addDeal,
      updateDeal,
      moveDealStage,
      deleteDeal,
      addTask,
      toggleTaskComplete,
      updateTask,
      deleteTask,
      addContact,
      updateContact,
      deleteContact,
      addCompany,
      updateCompany,
      deleteCompany,
      resetDemoData,
    ],
  )

  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>
}
