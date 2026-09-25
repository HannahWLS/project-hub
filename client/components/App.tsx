import { Link } from 'react-router'

function App() {
  return (
    <div className="app">
      <header>
        <Link to="/">Project-Hub</Link>
      </header>

      <main>
        <section>
          <p>Project Hub</p>

          <h1>Project Ideas</h1>
          <p>Brainstorm, explore and find your teams next build.</p>

          <Link to="/ideas/new">+ ADD IDEA</Link>
        </section>

        <section>
          <div>
            <button>ALL</button>
            <button>EASY</button>
            <button>MEDIUM</button>
            <button>HARD</button>
          </div>

          <select defaultValue="votes">
            <option value="votes">Most Voted</option>
            <option value="title">Title A-Z</option>
            <option value="difficulty">Difficulty</option>
          </select>
        </section>

        <section>
          {ideas.map((idea) => (
            <article key={idea.id}>
              <span>{idea.emoji}</span>

              <h2>{idea.title}</h2>

              <p>{idea.description_short}</p>

              <span>Difficulty: {idea.difficulty}</span>

              <div>
                <span>Votes: {idea.votes}</span>
                <span>Comments: {idea.comments}</span>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

export default App
