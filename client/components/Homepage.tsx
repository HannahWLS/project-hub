import { Link } from 'react-router'
import useIdeas from '../hooks/use-ideas'

function Homepage() {
  const ideas = useIdeas()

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

          <h1 className="mb-4 text-4xl font-bold tracking-wide md:text-5xl">
            Project Ideas
          </h1>

          <p className="mb-8 max-w-2xl leading-7 text-gray-600">
            Brainstorm, explore and find your teams next build.
          </p>

          <Link to="/ideas/new">
            <button className="bg-green-400 px-6 py-3 text-xs font-bold tracking-widest transition hover:bg-black hover:text-white">
              + ADD IDEA
            </button>
          </Link>
        </section>

        <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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

                  <p className="font-sans text-sm leading-6 text-gray-600">
                    {idea.description_short}
                  </p>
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
