import { EllipsisVertical } from 'lucide-react'
import { DropdownMenu } from 'radix-ui'
import Button from '../../components/Button'
import StatusTag from '../../components/StatusTag'
import { formatDate, formatPhone } from '../../lib/format'

const itemClass = 'flex min-h-11 cursor-pointer items-center rounded-control px-3 outline-none data-highlighted:bg-mist'

export default function ListingRow({ listing, onOpen }) {
  const waiting = listing.status === 'pending'
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-4 lg:grid-cols-[3fr_3fr_11rem_9.5rem]">
      <div className="min-w-0 wrap-break-word">
        <p className="font-semibold">{listing.name}</p>
        <p className="text-sm text-muted tabular-nums">{listing.postcode}, {formatPhone(listing.phone)}</p>
      </div>
      <div className="min-w-0 text-sm text-muted wrap-break-word max-lg:col-start-1">
        <p>{listing.ownerEmail ?? 'Added by an administrator'}</p>
        <p>Changed {formatDate(listing.updatedAt)}</p>
      </div>
      <div className="max-lg:col-start-1"><StatusTag listing={listing} /></div>
      <div className="flex items-center justify-end gap-1 max-lg:col-start-2 max-lg:row-span-3 max-lg:row-start-1 max-lg:self-start">
        <Button variant={waiting ? 'primary' : 'secondary'} onClick={() => onOpen('review')} aria-label={`${waiting ? 'Review' : 'View'} ${listing.name}`}>{waiting ? 'Review' : 'View'}</Button>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger aria-label={`More for ${listing.name}`} className="grid size-11 place-items-center rounded-control hover:bg-mist">
            <EllipsisVertical aria-hidden className="size-5" />
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content align="end" sideOffset={4} className="animate-fade z-30 min-w-40 rounded-control border border-line bg-paper p-1 shadow-lg">
              <DropdownMenu.Item className={itemClass} onSelect={() => onOpen('edit')}>Edit</DropdownMenu.Item>
              <DropdownMenu.Item className={`${itemClass} text-danger`} onSelect={() => onOpen('delete')}>Delete</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </li>
  )
}
