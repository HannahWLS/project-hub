import knex from 'knex'
import config from './knexfile.js'

import type { Ideas, IdeasStretch } from '../../models/ideas.ts'

type Environment = 'development' | 'production' | 'test'
const env = (process.env.NODE_ENV as Environment) || 'development'

const connection = knex(config[env])

export async function getAllIdeas(): Promise<Ideas[]> {
  const ideas = await connection('ideas')

  console.log(ideas)
  return ideas as Ideas[]
}

// NEW!!!!! Get a single idea by ID
export async function getIdeaById(
  id: number,
): Promise<IdeasStretch | undefined> {
  const idea = await connection('ideas').where('id', id).first()

  return idea
}
// ----------------------------

export async function updateIdea(
  id: number,
  name: string,
  title: string,
  description_short: string,
  description_long: string,
  difficulty: number,
): Promise<number> {
  return await connection('ideas')
    .where('id', id)
    .update({ name, title, description_short, description_long, difficulty })
}

export async function addNewIdea(
  name: string,
  title: string,
  description_long: string,
  description_short: string,
  difficulty: number,
): Promise<number> {
  const result = await connection('ideas').insert({
    name,
    title,
    description_long,
    description_short,
    difficulty,
  })
  const id = result[0]

  console.log(result)

  return id
}

// NEW! Votes function added Sat 12:07 by Hannah
export async function addVote(ideaId: number) {
  return connection('votes').insert({
    idea_id: ideaId,
  })
}

export async function getVotesByIdeaId(ideaId: number) {
  const result = await connection('votes')
    .where('idea_id', ideaId)
    .count('id as votes')
    .first()

  return Number(result?.votes)
}

// ---------------------------------------------------------

export default connection
