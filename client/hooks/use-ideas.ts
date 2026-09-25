// Import useQuery
import { useQuery } from '@tanstack/react-query'

// Import superagent request
import request from 'superagent'

// Import Ideas model
import { Ideas } from '../../models/ideas'

// Create root url
const rootURL = new URL(`/api/v1`, document.baseURI)

// useIdeas function
export default function useIdeas() {
  return useQuery({
    queryKey: ['ideas'],
    queryFn: async () => {
      const res = await request.get(`${rootURL}/ideas`)
      if (res.ok) {
        return res.body as { ideas: Ideas[] }
      }

      throw new Error(res.text)
    },
  })
}
