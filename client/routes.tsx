/* eslint-disable react/jsx-key */
import { createRoutesFromElements, Route } from 'react-router'
import App from './components/App'
import Homepage from './components/Homepage'
import Idea from './components/Idea'
import NewIdea from './components/NewIdea'

const routes = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Homepage />} />
    <Route path="/ideas/:id" element={<Idea />} />
    <Route path="/ideas/new" element={<NewIdea />} />
  </Route>,
)

export default routes
