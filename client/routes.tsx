/* eslint-disable react/jsx-key */
import { createRoutesFromElements, Route, Routes } from 'react-router'
import type { ComponentType } from 'react'
import App from './components/App'
//import Idea from './components/Idea'
import EditIdea from './components/EditIdeaForm'
import NewIdea from './components/NewIdea'

const EditIdeaRoute = EditIdea as unknown as ComponentType

//<Route path="/ideas/:id" element={<Idea />} />

const routes = createRoutesFromElements(
  <Routes>
    <Route path="/" element={<App />} />
    <Route path="/ideas/new" element={<NewIdea />} />
    <Route path="/ideas/:id/edit" element={<EditIdeaRoute />} />
  </Routes>,
)

export default routes
