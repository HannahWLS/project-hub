import express from 'express'

import * as db from '../db/connection.ts'

const router = express.Router()

router.get('/', async (req, res, next) => {
  try {
    const ideas = await db.getAllIdeas()

    res.json({ ideas })
  } catch (e) {
    next(e)
  }
})

// NEW!!! Get a single idea by ID

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const idea = await db.getIdeaById(id)

    if (!idea) {
      return res.sendStatus(404)
    }

    res.json({ idea })
  } catch (e) {
    next(e)
  }
})

//----------------------------

router.patch('/:id', async (req, res, next) => {
  try {
    const { title, name, description_short, description_long, difficulty } =
      req.body
    const id = Number(req.params.id)

    const ideaUpdated = await db.updateIdea(
      id,
      name,
      title,
      description_short,
      description_long,
      difficulty,
    )

    if (!ideaUpdated) {
      return res.sendStatus(404)
    }

    res.sendStatus(204)
  } catch (e) {
    next(e)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const { name, title, description_long, description_short, difficulty } =
      req.body
    const id = await db.addNewIdea(
      name,
      title,
      description_long,
      description_short,
      difficulty,
    )

    const url = `/api/v1/ideas/${id}`
    res.setHeader('ideas', url)
    res.status(201).json({ id })
  } catch (e) {
    next(e)
  }
})

// NEW! Votes function added Sat 12:07 by Hannah
router.get('/:id/votes', async (req, res, next) => {
  try {
    const id = Number(req.params.id)

    const votes = await db.getVotesByIdeaId(id)

    res.json({ votes })
  } catch (error) {
    next(error)
  }
})

router.post('/:id/votes', async (req, res, next) => {
  try {
    const id = Number(req.params.id)

    await db.addVote(id)

    res.sendStatus(201)
  } catch (error) {
    next(error)
  }
})

//----------------------------------------------------

export default router
