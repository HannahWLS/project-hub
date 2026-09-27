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
  title,
  description_short,
  description_long,
  difficulty,
  submitLabel,
  onSubmit,
}: Props) {
  const ideas = useIdeas()
  const [formState, setFormState] = useState({
    id,
    name,
    title,
    description_short,
    description_long,
    difficulty: difficulty ?? 3,
  })

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target
    setFormState((previous) => ({
      ...previous,
      [name]: name === 'difficulty' ? Number(value) : value,
    }))
  }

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
  // Tailwind ----------
  // mb: margin-bottom
  // px: padding-left and padding-right
  // py: padding-top and padding-bottom
  // text-xs: text size extra small
  // font-bold: font weight bold
  // tracking-widest: letter spacing widest
  // transition: transition effect
  // hover:bg-black: background color black on hover
  // hover:text-white: text color white on hover

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#d8d6cf] bg-white p-8 "
    >
      {/* Idea.id might need to be changed here putting it here for now */}
      <input type="hidden" name="id" value="{{idea.id}}" />

      {/* User's name*/}
      <label
        htmlFor="name"
        className="mb-2 block text-[10px] tracking-[0.2em] text-gray-500 uppercase"
      >
        Name
      </label>
      {/* Inputs go here */}
      <input
        type="text"
        id="name"
        name="name"
        placeholder="Username"
        onChange={handleChange}
        value={formState.name}
        className="mb-8 w-full border border-gray-300 bg-white px-4 py-3 font-sans text-sm outline-none transition placeholder:text-gray-400 focus:border-green-400"
      />

      {/* Title */}
      <label
        htmlFor="title"
        className="mb-2 block text-[10px] tracking-[0.2em] text-gray-500 uppercase"
      >
        Title
      </label>
      <input
        type="text"
        id="title"
        name="title"
        placeholder="Idea Title"
        onChange={handleChange}
        value={formState.title}
        className="mb-8 w-full border border-gray-300 bg-white px-4 py-3 font-sans text-sm outline-none transition placeholder:text-gray-400 focus:border-green-400"
      />

      {/* Short Description */}
      <label
        htmlFor="description_short"
        className="mb-2 block text-[10px] tracking-[0.2em] text-gray-500 uppercase"
      >
        Short Description
      </label>
      <input
        type="text"
        id="description_short"
        name="description_short"
        placeholder="Idea Short Description"
        onChange={handleChange}
        value={formState.description_short}
        className="mb-8 w-full border border-gray-300 bg-white px-4 py-3 font-sans text-sm outline-none transition placeholder:text-gray-400 focus:border-green-400"
      />

      {/* Long Description*/}
      <label
        htmlFor="description_long"
        className="mb-2 block text-[10px] tracking-[0.2em] text-gray-500 uppercase"
      >
        Long Description
      </label>
      <input
        type="text"
        id="description_long"
        name="description_long"
        placeholder="Idea Long Description"
        onChange={handleChange}
        value={formState.description_long}
        className="mb-8 w-full border border-gray-300 bg-white px-4 py-3 font-sans text-sm outline-none transition placeholder:text-gray-400 focus:border-green-400"
      />

      {/* Difficulty selector */}
      <label
        htmlFor="difficulty"
        className="mb-2 block text-[10px] tracking-[0.2em] text-gray-500 uppercase"
      >
        Difficulty
      </label>

      <select
        id="difficulty"
        name="difficulty"
        value={formState.difficulty}
        onChange={handleChange}
        required
        className="mb-8 w-full border border-gray-300 bg-white px-4 py-3 font-sans text-sm outline-none transition focus:border-green-400"
      >
        <option value={1}>Very Easy</option>
        <option value={2}>Easy</option>
        <option value={3}>Medium</option>
        <option value={4}>Hard</option>
        <option value={5}>Very Hard</option>
      </select>

      {/* Submit button */}
      <button className="bg-green-400 px-6 py-3 text-xs font-bold tracking-widest uppercase transition hover:bg-black hover:text-white">
        {submitLabel}
      </button>
    </form>
  )
}
// left the original here in case i mucked anything up
//   return (
//     <form onSubmit={handleSubmit} className="form">
//       {/* Idea.id might need to be changed here putting it here for now */}
//       <input type="hidden" name="id" value="{{idea.id}}" />

//       {/* User's name*/}
//       <label htmlFor="name" className="label">
//         Name
//       </label>
//       {/* Inputs go here */}
//       <input
//         type="text"
//         id="name"
//         name="name"
//         placeholder="Username"
//         onChange={handleChange}
//         value={formState.name}
//       />

//       {/* Title */}
//       <label htmlFor="title" className="label">
//         Title
//       </label>
//       <input
//         type="text"
//         id="title"
//         name="title"
//         placeholder="Idea Title"
//         onChange={handleChange}
//         value={formState.title}
//       />

//       {/* Short Description */}
//       <label htmlFor="description_short" className="label">
//         Short Description
//       </label>
//       <input
//         type="text"
//         id="description_short"
//         name="description_short"
//         placeholder="Idea Short Description"
//         onChange={handleChange}
//         value={formState.description_short}
//       />

//       {/* Long Description*/}
//       <label htmlFor="description_long" className="label">
//         Long Description
//       </label>
//       <input
//         type="text"
//         id="description_long"
//         name="description_long"
//         placeholder="Idea Long Description"
//         onChange={handleChange}
//         value={formState.description_long}
//       />

//       {/* Submit button */}
//       <button>{submitLabel}</button>
//     </form>
//   )
// }
