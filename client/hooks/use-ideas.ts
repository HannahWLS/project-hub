// Import useQuery
import { useQuery } from '@tanstack/react-query'

// Import superagent request
import request from 'superagent'

// Create root url
const rootURL = new URL(`/api/v1`, document.baseURI)

// useIdeas function
export default function useIdeas() {
  return useQuery
}
