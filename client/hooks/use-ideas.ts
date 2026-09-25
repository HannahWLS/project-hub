// Import useQuery
import { useQuery } from '@tanstack/react-query'

// Import superagent request
import request from 'superagent'

// Import Ideas model
import type { Ideas, IdeasStretch } from '../../models/ideas'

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

// NEW!!!!! useIdea function to get a single idea by ID
export function useIdea(id: number) {
  return useQuery({
    queryKey: ['idea', id],

    queryFn: async () => {
      const res = await request.get(`${rootURL}/ideas/${id}`)

      if (res.ok) {
        return res.body.idea as IdeasStretch
      }

      throw new Error(res.text)
    },
  })
}
