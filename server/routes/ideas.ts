import express from 'express'

import * as db from '../db/connection.ts'


const router = express.Router()

router.get('/', async (req, res, next) => {
  try{
    const ideas = await db.getAllIdeas()

    res.json({ ideas })
  } catch(e) {
    next(e)
  }
})

router.patch('/:id', async (req, res, next) => {
  try {
    const {  title, user_id, description_short, description_long } = req.body
    const id = Number(req.params.id)

    const ideaUpdated = await db.updateIdea(
      id,
      user_id,
      title,
      description_short,
      description_long
    )

    if(!ideaUpdated) {
      return res.sendStatus(404)
    }

    res.sendStatus(204)
  } catch(e){
    next(e)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const { user_id, title, description_long, description_short } = req.body
    const id = await db.addNewIdea(
      user_id,
      title,
      description_long,
      description_short
    )

    const url = `/api/v1/ideas/${id}`
    res.setHeader('ideas', url)
    res.status(201).json({ location: url })

  } catch (e) {
    next(e)
  }
  
})




export default router