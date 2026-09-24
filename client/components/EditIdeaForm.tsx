// Import react components
import { useState, FormEvent, ChangeEvent } from 'react'

// Import useIdeas function
import useIdeas from '../hooks/use-ideas'

// Import Ideas model
import { Ideas } from '../../models/ideas'

// Add extra Props to Ideas model
interface Props extends Ideas {
  submitLabel: string
  onSubmit: (_: Ideas) => void
}

export default function EditIdeaForm({
  id,
  name,
  //submitLabel,
  title,
  description_short,
  description_long,
  onSubmit,
}: Props) {
  const ideas = useIdeas()
  const [formState, setFormState] = useState({
    id,
    name,
    title,
    description_short,
    description_long,
  })

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target
    setFormState((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  // Log varibles that aren't being used to fix errors
  // Feel free to delete these logs if it takes up space in the console
  console.log(handleChange)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit(formState)
  }

  if (ideas.isPending) {
    return <h3>Loading</h3>
  }

  if (ideas.isError || !ideas.data) {
    return 'Failed to load the ideas data'
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      {/* Idea.id might need to be changed here putting it here for now */}
      <input type="hidden" name="id" value="{{idea.id}}" />

      {/* User's name*/}
      <label htmlFor="name" className="label">
        Name
      </label>
      {/* Inputs go here */}
      <input
        type="text"
        id="name"
        name="name"
        placeholder="Idea Username"
        onChange={handleChange}
        value={formState.name}
      />

      {/* Title */}
      <label htmlFor="title" className="label">
        Title
      </label>
      <input
        type="text"
        id="title"
        name="title"
        placeholder="Idea title"
        onChange={handleChange}
        value={formState.title}
      />

      {/* Short Description */}
      <label htmlFor="description_short" className="label">
        Short Description
      </label>
      <input
        type="text"
        id="description_short"
        name="description_short"
        placeholder="Idea Short Description"
        onChange={handleChange}
        value={formState.description_short}
      />

      {/* Long Description*/}
      <label htmlFor="description_long" className="label">
        Long Description
      </label>
      <input
        type="text"
        id="description_long"
        name="description_long"
        placeholder="Idea Long Description"
        onChange={handleChange}
        value={formState.description_long}
      />
    </form>
  )
}
