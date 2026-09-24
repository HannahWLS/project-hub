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

export async function updateIdea(
  id: number,
  user_id: string,
  title: string,
  description_short: string,
  description_long: string
): Promise<number> {
  return await connection('ideas').where('id', id).update({  title, description_short, description_long })
}

export async function addNewIdea(
  user_id: string,
  title: string,
  description_long: string,
  description_short: string
): Promise<number> {
  const result = await connection('ideas').insert({user_id, title, description_long, description_short})
  const id = result[0]

  console.log(result)

  return id
}


export default connection
