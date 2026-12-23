const statuses = {
  pending: { label: 'Waiting for approval', className: 'bg-warning-soft text-[#8a4b00]' },
  approved: { label: 'Live', className: 'bg-brand text-white' },
  hidden: { label: 'Hidden by owner', className: 'bg-[#efe7e7] text-[#8a3a3a]' },
  rejected: { label: 'Needs a change', className: 'bg-danger-soft text-danger' },
}

export default function StatusTag({ listing }) {
  const status = listing.status === 'approved' && !listing.isAvailable ? 'hidden' : listing.status
  const { label, className } = statuses[status]
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-sm font-semibold leading-tight ${className}`}>{label}</span>
}
