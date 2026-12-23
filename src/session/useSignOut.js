import { toast } from 'sonner'
import { signOut } from '../api/client'
import { clearListingDraft } from '../features/listing/listingDraft'
import { useSession } from './sessionContext'

export function useSignOut() {
  const { user } = useSession()
  return async () => {
    try {
      await signOut()
      clearListingDraft(user.id)
    } catch (error) {
      toast.error(`You are still signed in. ${error.message}`)
    }
  }
}
