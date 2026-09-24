/* eslint-disable react/jsx-key */
import { createRoutesFromElements, Route, Routes } from 'react-router'
import App from './components/App'
import Idea from './components/Idea'
import EditIdea from './components/EditIdea'
import NewIdea from './components/NewIdea'

const routes = createRoutesFromElements(
  <Routes>
    <Route index element={<App />} />
    <Route path="ideas/new" element={<NewIdea />} />
    <Route path="ideas/:id" element={<Idea />} />
    <Route path="ideas/:id/edit" element={<EditIdea />} />
  </Routes>,
)

export default routes
