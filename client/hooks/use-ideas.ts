// Import useQuery
import { useQuery } from '@tanstack/react-query'

// Import superagent request
import request from 'superagent'

// Import Ideas model
import { Ideas } from '../../models/ideas'

// Create root url
const rootURL = new URL(`/api/v1`, document.baseURI)
