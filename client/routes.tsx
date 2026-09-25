/* eslint-disable react/jsx-key */
import { createRoutesFromElements, Route } from 'react-router'
import type { ComponentType } from 'react'
import App from './components/App'
import Idea from './components/Idea'
import NewIdea from './components/NewIdea'
import EditIdea from './components/EditIdeaForm'

const EditIdeaRoute = EditIdea as unknown as ComponentType

const routes = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route path="/ideas/:id" element={<Idea />} />
    <Route path="/ideas/new" element={<NewIdea />} />
    <Route path="/ideas/:id/edit" element={<EditIdeaRoute />} />
  </Route>,
)

export default routes
