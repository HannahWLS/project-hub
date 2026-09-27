import { Link, useParams } from 'react-router'
import { useIdea } from '../hooks/use-ideas'

// Votes import
import { useAddVote, useVotes } from '../hooks/use-votes'

// Placeholder data for sections not connected to the database yet
const placeholderData = {
  difficulty: 3,
  difficultyLabel: 'MEDIUM',

  comments: [
    {
      id: 1,
      name: 'Hannah',
      date: '2 days ago',
      comment: 'Love this! We could add a streak system for consistent care.',
    },
    {
      id: 2,
      name: 'Josh',
      comment:
        'The Perenual API is free up to 100 req/day on the free tier, worth checking limits.',
    },
    {
      id: 3,
      name: 'Sam',
      comment:
        'Could also use the OpenWeatherMap API to auto-adjust watering based on rain forecast.',
    },
  ],
}

export default function SingleIdea() {
  // Get the idea ID from the URL
  const { id } = useParams()

  // Get the idea from the database
  const { data: idea, isPending, isError } = useIdea(Number(id))
  const { data: votes } = useVotes(Number(id))
  const addVote = useAddVote(Number(id))

  // Show while data is loading
  if (isPending) {
    return <p>Loading idea...</p>
  }

  // Show if there was a problem getting the data
  if (isError) {
    return <p>There was an error loading the idea.</p>
  }

  // Tailwind ----------
  // mb: margin-bottom
  // px: padding-left and padding-right (horizonal)
  // py: padding-top and padding-bottom (vertical)
  // max-w-5xl: max-width of 80rem (1280px)
  // md: medium breakpoint (768px)
  // mx-auto: margin left and right auto (centers the element)
  // tracking: between letters
  // leading: between lines
  // justify-between: spreads evenly
  const difficultyLabel =
    idea.difficulty <= 2 ? 'EASY' : idea.difficulty === 3 ? 'MEDIUM' : 'HARD'

  const difficultyLabel =
    idea.difficulty <= 2 ? 'EASY' : idea.difficulty === 3 ? 'MEDIUM' : 'HARD'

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

      {/* Main content */}
      <main className="mx-auto max-w-4xl px-6 py-14">
        {/* Back to all ideas */}
        <Link
          to="/"
          className="mb-12 inline-block text-xs tracking-widest text-gray-600 hover:text-black"
        >
          ← ALL IDEAS
        </Link>

        {/* Idea */}
        <section>
          {/* Project label */}
          <div className="mb-4 flex items-center gap-2 text-xs tracking-widest text-green-500">
            <span>{idea.emoji}</span>

            <span>PROJECT | added by {idea.name}</span>
          </div>

          {/* Title, description and edit button */}
          <div className="flex items-start justify-between gap-6">
            <div>
              <h1 className="mb-4 text-4xl font-bold tracking-wide ">
                {idea.title.toUpperCase()}
              </h1>

              <p className="max-w-3xl leading-7 text-gray-600">
                {idea.description_long}
              </p>
            </div>

            <Link
              to={`/ideas/${idea.id}/edit`}
              className="shrink-0 border border-gray-300 bg-white px-5 py-3 text-xs tracking-widest transition hover:border-black"
            >
              EDIT IDEA
            </Link>
          </div>

          {/* Difficulty + Votes */}
          <div className="mt-10 mb-8 flex gap-4">
            {/* Difficulty */}
            <div className="border border-gray-300 bg-white p-5">
              <p className="mb-3 text-[10px] tracking-[0.2em] text-gray-400">
                DIFFICULTY
              </p>

              <div className="flex items-center gap-3">
                <span className="text-orange-400">
                  {'★'.repeat(idea.difficulty)}

                  <span className="text-gray-300">
                    {'★'.repeat(5 - idea.difficulty)}
                  </span>
                </span>

                <span className="border border-orange-200 bg-orange-50 px-2 py-1 text-[10px] tracking-widest text-orange-500">
                  {difficultyLabel}
                </span>
              </div>
            </div>

            {/* Votes */}
            <div className="flex flex-1 items-center justify-between border border-gray-300 bg-white px-6 py-5">
              <div className="flex items-center gap-4">
                <span className="text-2xl">👍</span>

                <span className="text-2xl font-bold">{votes?.votes}</span>

                <span className="text-[10px] tracking-[0.2em] text-gray-400">
                  TEAM MEMBERS WOULD BUILD THIS
                </span>
              </div>

              <button
                type="button"
                onClick={() => addVote.mutate()}
                className="ml-6 bg-green-400 px-5 py-3 text-xs font-bold tracking-widest transition hover:bg-black hover:text-white"
              >
                I WOULD BUILD THIS
              </button>
            </div>
          </div>

          {/* Discussion */}
          <div className="mt-12 mb-8">
            <h2 className="mb-6 text-sm font-bold tracking-widest">
              💬 DISCUSSION ({placeholderData.comments.length})
            </h2>

            <div className="space-y-5">
              {placeholderData.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="border-l-2 border-gray-200 pl-5"
                >
                  <div className="mb-2 flex items-center gap-3 text-xs">
                    <span className="font-bold">{comment.name}</span>
                  </div>

                  <p className="font-sans text-sm leading-6 text-gray-700">
                    {comment.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Add comment */}
          <div className="border border-gray-300 bg-white p-6">
            <label
              htmlFor="comment"
              className="mb-4 block text-[10px] tracking-[0.2em] text-gray-400"
            >
              ADD COMMENT
            </label>

            <textarea
              id="comment"
              name="comment"
              rows={4}
              placeholder="Share your thoughts on this idea..."
              className="mb-4 w-full resize-none border border-gray-300 bg-[#f8f7f2] p-4 font-sans text-sm outline-none focus:border-black"
            />

            <button
              type="button"
              className="bg-gray-200 px-5 py-3 text-xs tracking-widest text-gray-500 transition hover:bg-black hover:text-white"
            >
              POST COMMENT
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
