import knex from 'knex'
import config from './knexfile.js'

import type { Ideas } from '../../models/ideas.ts'

type Environment = 'development' | 'production' | 'test'
const env = (process.env.NODE_ENV as Environment) || 'development'

const connection = knex(config[env])

export async function getAllIdeas(): Promise<Ideas[]> {
  const ideas = await connection('ideas')

  console.log(ideas)
  return ideas as Ideas[]
}


export default connection
