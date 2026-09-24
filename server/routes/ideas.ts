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




export default router