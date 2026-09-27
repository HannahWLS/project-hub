// Import useQuery
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

// Import superagent request
import request from 'superagent'

// Create root url
const rootURL = new URL(`/api/v1`, document.baseURI)

export function useVotes(ideaId: number) {
  return useQuery({
    queryKey: ['votes', ideaId],

    queryFn: async () => {
      const res = await request.get(`${rootURL}/ideas/${ideaId}/votes`)

      return res.body as { votes: number }
    },
  })
}

// mutation to add vote
export function useAddVote(ideaId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      await request.post(`${rootURL}/ideas/${ideaId}/votes`)
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['votes', ideaId],
      })
    },
  })
}
