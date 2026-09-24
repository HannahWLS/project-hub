// Import tanstack react query functions
import { useMutation, useQueryClient } from '@tanstack/react-query'

// Import superagent request
import request from 'superagent'

// Import Ideas model
import { Ideas } from '../../models/ideas'

// Create rooturl
const rooturl = new url('/api/v1', document.baseURI)

// useCreateIdea function
export default function useCreateIdea(){}