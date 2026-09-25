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
    <div className="app">
      <header>
        <Link to="/">Project Hub</Link>
      </header>

      <main>
        <section>
          <p>//ProjectHub</p>

          <h1>Project Ideas</h1>

          <p>Brainstorm, explore and find your team's next build.</p>

          <Link to="/ideas/new">
            <button>+ ADD IDEA</button>
          </Link>
        </section>

        <section>
          {ideas.data?.ideas.length === 0 ? (
            <p>No ideas yet.</p>
          ) : (
            ideas.data?.ideas.map((idea) => (
              <Link
                to={`/ideas/${idea.id}`}
                key={idea.id}
                className="idea-link"
              >
                <article key={idea.id}>
                  <span>{idea.name}</span>

                  <h2>{idea.title}</h2>

                  <p>{idea.description_short}</p>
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
