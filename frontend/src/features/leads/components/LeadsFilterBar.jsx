import { Button, Select } from '@/components/ui'
import { LEAD_SOURCES, LEAD_STATUSES, SCORE_RANGES } from '@/config/constants'
import './LeadsFilterBar.css'

export function LeadsFilterBar({
  statusFilter,
  sourceFilter,
  scoreFilter,
  onStatusChange,
  onSourceChange,
  onScoreChange,
  onReset,
}) {
  const hasFilters =
    statusFilter !== 'all' || sourceFilter !== 'all' || scoreFilter !== 'all'

  return (
    <div className="cl-filter-bar">
      <Select
        aria-label="Filter by status"
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        options={[
          { value: 'all', label: 'All Statuses' },
          ...LEAD_STATUSES.map((s) => ({ value: s, label: s })),
        ]}
      />
      <Select
        aria-label="Filter by source"
        value={sourceFilter}
        onChange={(e) => onSourceChange(e.target.value)}
        options={[
          { value: 'all', label: 'All Sources' },
          ...LEAD_SOURCES.map((s) => ({ value: s, label: s })),
        ]}
      />
      <Select
        aria-label="Filter by score"
        value={scoreFilter}
        onChange={(e) => onScoreChange(e.target.value)}
        options={[{ value: 'all', label: 'All Scores' }, ...SCORE_RANGES]}
      />
      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="cl-filter-bar__reset"
          onClick={onReset}
        >
          Reset filters
        </Button>
      )}
    </div>
  )
}
