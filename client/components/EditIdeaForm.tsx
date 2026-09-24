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
  user_id,
  title,
  description_short,
  description_long,
  submitLabel,
  onSubmit,
}: Props) {
  const ideas = useIdeas()
  const [formSate, setFormState] = useState({
    user_id,
    title,
    description_short,
    description_long,
  })
}

const handleChange = (
  event: ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >,
) => {
  const { user_id, value } = EventTarget
  setFormState((previous) => ({
    ...previous,
    [user_id]: value,
  }))
}
