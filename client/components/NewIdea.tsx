// Navigation
import { useNavigate } from 'react-router'

// Import Ideas model
import { Ideas } from '../../models/ideas'

// useCreateIdea hook
import useCreateIdea from '../hooks/use-create-idea'

// Import EditIdeaForm
import EditIdeaForm from './EditIdeaForm'

// NewIdea function
export default function NewIdea() {
  const createIdea = useCreateIdea()
  const navigate = useNavigate()
  const handleSubmit = async (idea: Ideas) => {
    await createIdea.mutateAsync(idea)
    navigate(`/ideas/${idea.title}`)
  }

  // Log out handleSubmit
  console.log(handleSubmit)

  // Return the idea form
  return (
    <>
      {/* A Navigation function between idea dates or topics ect could go here*/}
      <h2>New Idea</h2>
      {/*EditIdeaForm goes here*/}
      <EditIdeaForm
        submitLabel="Create Idea"
        id={1}
        name=""
        title=""
        description_short=""
        description_long=""
        onSubmit={handleSubmit}
      />
    </>
  )
}

// export interface Ideas {
//   id: number
//   user_id?: number
//   name: string
//   title: string
//   description_short: string
//   description_long: string
// }
