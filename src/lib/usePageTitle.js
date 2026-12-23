import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Nearest Surveyor` : 'Nearest Surveyor'
  }, [title])
}
