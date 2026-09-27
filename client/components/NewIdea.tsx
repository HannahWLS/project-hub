// Navigation
import { useNavigate, Link } from 'react-router'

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
    const newIdea = await createIdea.mutateAsync(idea)
    navigate(`/ideas/${newIdea.id}`)
  }

  // Return the idea form

  // Tailwind ----------
  // mb: margin-bottom
  // px: padding-left and padding-right
  // py: padding-top and padding-bottom
  // max-w-5xl: max-width of 80rem (1280px)
  // md: medium breakpoint (768px)

  return (
    <div className="min-h-screen bg-[#f5f4ef] font-mono text-[#151515]">
      {/* Header */}
      <header className="border-b border-[#d8d6cf]">
        <div className="mx-auto flex max-w-5xl items-center px-6 py-4">
          <Link to="/" className="flex items-center gap-2 font-bold">
            <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-green-400 text-xs">
              PH
            </span>

            <span>ProjectHub</span>
          </Link>
        </div>
      </header>

      {/* A Navigation function between idea dates or topics ect could go here*/}
      <main className="mx-auto max-w-4xl px-6 py-14">
        {/* Back to all ideas */}
        <Link
          to="/"
          className="mb-12 inline-block text-xs tracking-widest text-gray-600 hover:text-black"
        >
          ← BACK TO ALL IDEAS
        </Link>

        <section>
          <div className="flex items-start justify-between gap-6">
            <div>
              <h1 className="mb-4 text-4xl font-bold tracking-wide ">
                New Idea
              </h1>
            </div>
          </div>

          <div className="mt-8 max-w-3xl pb-24">
            {/*EditIdeaForm goes here*/}

            <EditIdeaForm
              submitLabel="Create Idea"
              id={1}
              name=""
              title=""
              description_short=""
              description_long=""
              difficulty={3}
              onSubmit={handleSubmit}
            />
          </div>
        </section>
      </main>
    </div>
  )
}
