import { Link } from 'react-router'
import useIdeas from '../hooks/use-ideas'
import { useState } from 'react'

function Homepage() {
  const ideas = useIdeas()

  const [aplhabetSort, setAplhabetSort] = useState(false)

  function onAlphaBetToggleClick() {
    setAplhabetSort(!aplhabetSort)
  }

  if (ideas.isPending) {
    return <h2>Loading ideas...</h2>
  }

  if (ideas.isError) {
    return (
      <div>
        <h2>Failed to load ideas</h2>
        <p>{ideas.error.message}</p>
      </div>
    )
  }

  if (aplhabetSort === true) {
    ideas.data.ideas.sort((idea, idea2) => idea.name.localeCompare(idea2.name))
  }

  // Tailwind ----------
  // mb: margin-bottom
  // px: padding-left and padding-right
  // py: padding-top and padding-bottom
  // max-w-5xl: max-width of 80rem (1280px)
  // md: medium breakpoint (768px)
  // lg: large breakpoint (1024px)
  // text-gray-600: text color gray-600
  // text-green-500: text color green-500
  // hover:text-black: on hover, text color black
  // hover:bg-black: on hover, background color black
  // hover:text-white: on hover, text color white
  // mx-auto: margin left and right auto (centers the element)
  //lg:grid-cols-3: on large screens, grid has 3 columns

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

      <main className="mx-auto max-w-5xl px-6 py-14">
        <section className="mb-14">
          <p className="mb-4 text-xs tracking-[0.2em] text-green-500">
            ProjectHub
          </p>

          <h1 className="mb-4 text-4xl font-bold tracking-wide">
            Project Ideas
          </h1>

          <p className="mb-13 max-w-2xl  text-gray-600">
            Brainstorm, explore and find your teams next build.
          </p>

          <Link to="/ideas/new">
            <button className="bg-green-400 px-6 py-3 text-xs font-bold tracking-widest transition hover:bg-black hover:text-white">
              + ADD IDEA
            </button>
          </Link>

          <button
            onClick={onAlphaBetToggleClick}
            className="bg-green-400 px-6 py-3 text-xs font-bold tracking-widest transition hover:bg-black hover:text-white"
          >
            {aplhabetSort === true ? 'Names sorted' : 'Sort by name A-Z'}
          </button>
        </section>

        <section className="grid gap-5  grid grid-cols-1 md:grid-cols-3">
          {ideas.data?.ideas.length === 0 ? (
            <p className="text-sm text-gray-500">No ideas yet.</p>
          ) : (
            ideas.data?.ideas.map((idea) => (
              <Link to={`/ideas/${idea.id}`} key={idea.id} className="block">
                <article
                  key={idea.id}
                  className="flex h-full min-h-64 flex-col border border-gray-300 bg-white p-6 transition hover:-translate-y-1 hover:border-black hover:shadow-md"
                >
                  <span className="mb-5 text-xs tracking-[0.2em] text-green-500">
                    {idea.name}
                  </span>

                  <h2 className="mb-4 text-xl font-bold tracking-wide">
                    {idea.title}
                  </h2>

                  <p className="font-sans text-sm  text-gray-600">
                    {idea.description_short}
                  </p>
                  <div className="mt-auto pt-6">
                    <p className="mb-2 text-[10px] tracking-[0.2em] text-gray-400">
                      DIFFICULTY
                    </p>

                    <span className="text-orange-400">
                      {'★'.repeat(idea.difficulty)}
                      <span className="text-gray-300">
                        {'★'.repeat(5 - idea.difficulty)}
                      </span>
                    </span>
                  </div>
                </article>
              </Link>
            ))
          )}
        </section>
      </main>
    </div>
  )
}

export default Homepage
