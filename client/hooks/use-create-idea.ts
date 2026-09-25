// Import tanstack react query functions
import { useMutation, useQueryClient } from '@tanstack/react-query'

// Import superagent request
import request from 'superagent'

// Import Ideas model
import { Ideas } from '../../models/ideas'

// Create rooturl
const rooturl = new URL('/api/v1', document.baseURI)

// useCreateIdea function
export default function useCreateIdea() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (idea: Ideas) => {
      const res = await request.post(`${rooturl}/ideas`).send(idea)
      return res.body
    },
    onSuccess: () => {
      // There is no queryKey yet
      queryClient.invalidateQueries({ queryKey: ['ideas'] })
    },
  })
}
