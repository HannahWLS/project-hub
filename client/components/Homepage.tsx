import { Link } from 'react-router'
import useIdeas from '../hooks/use-ideas'

function Homepage() {
  const ideas = useIdeas()

  if (ideas.isPending) {
    return (
      <div className="min-h-screen bg-[#f5f4ef] p-10 font-mono text-[#151515]">
        <p className="text-sm tracking-widest">LOADING IDEAS...</p>
      </div>
    )
  }

  if (ideas.isError) {
    return (
      <div className="min-h-screen bg-[#f5f4ef] p-10 font-mono text-[#151515]">
        <h2 className="mb-2 font-bold">FAILED TO LOAD IDEAS</h2>
        <p className="text-sm text-gray-600">{ideas.error.message}</p>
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

      {/* Main */}
      <main className="mx-auto max-w-5xl px-6 py-14">
        {/* Hero */}
        <section className="mb-14">
          <p className="mb-4 text-xs tracking-[0.2em] text-green-500">
            PROJECTHUB
          </p>

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h1 className="mb-5 text-5xl font-bold tracking-wide md:text-6xl">
                PROJECT IDEAS
              </h1>

              <p className="max-w-xl leading-7 text-gray-600">
                Brainstorm, explore and find your teams next build.
              </p>
            </div>

            <Link
              to="/ideas/new"
              className="w-fit bg-green-400 px-6 py-4 text-xs font-bold tracking-widest transition hover:bg-black hover:text-white"
            >
              + ADD IDEA
            </Link>
          </div>
        </section>

        {/* Ideas heading */}
        <section className="mb-5 flex items-center justify-between border-b border-[#d8d6cf] pb-4">
          <h2 className="text-xs font-bold tracking-[0.2em]">ALL IDEAS</h2>

          <span className="text-xs text-gray-400">
            {ideas.data?.ideas.length} IDEAS
          </span>
        </section>

        {/* Ideas grid */}
        <section>
          {ideas.data?.ideas.length === 0 ? (
            <div className="border border-gray-300 bg-white p-10 text-center">
              <p className="text-sm text-gray-500">No ideas yet.</p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ideas.data?.ideas.map((idea) => (
                <Link to={`/ideas/${idea.id}`} key={idea.id} className="group">
                  <article className="flex h-full min-h-64 flex-col border border-gray-300 bg-white p-6 transition hover:-translate-y-1 hover:border-black hover:shadow-md">
                    {/* Project label */}
                    <div className="mb-6 flex items-center gap-2 text-[10px] tracking-[0.2em] text-green-500">
                      <span>PROJECT</span>

                      <span className="text-gray-300">·</span>

                      <span className="text-gray-400">{idea.name}</span>
                    </div>

                    {/* Idea title */}
                    <h2 className="mb-4 text-xl font-bold tracking-wide">
                      {idea.title.toUpperCase()}
                    </h2>

                    {/* Description */}
                    <p className="mb-8 font-sans text-sm leading-6 text-gray-600">
                      {idea.description_short}
                    </p>

                    {/* View idea */}
                    <div className="mt-auto border-t border-gray-200 pt-4">
                      <span className="text-[10px] font-bold tracking-[0.2em] transition group-hover:text-green-500">
                        VIEW IDEA →
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default Homepage
