import { Link } from 'react-router'
import type { Ideas } from '../../models/ideas'

//Place holder dummy data while awaiting backend code.
const ideas: Ideas[] = [
  {
    id: 1,
    user_id: 1,
    emoji: '🌱',
    title: 'Plant Care Tracker',
    description_short:
      'Track your plants and never forget to water them.',
    description_long:
      'An application for tracking plants and their watering schedules.',
    difficulty: 1,
    votes: 23,
    comments: 5,
  },
  {
    id: 2,
    user_id: 2,
    emoji: '🥾',
    title: 'Adventure Buddy',
    description_short:
      'Find people to explore new places and activities with.',
    description_long:
      'An application for finding people interested in similar adventures.',
    difficulty: 3,
    votes: 3,
    comments: 3,
  },
  {
    id: 3,
    user_id: 3,
    emoji: '🍳',
    title: 'Recipe Roulette',
    description_short:
      'Generate random recipes based on the ingredients you have.',
    description_long:
      'A recipe generator that helps users decide what to cook.',
    difficulty: 2,
    votes: 10,
    comments: 2,
  },
]


function App() {
  return (
   <div className='app'>

    <header>
      <Link to="/">
        Project-Hub
      </Link>
      </header>

      <main>
        <section>
          <p>Project Hub</p>

          <h1>Project Ideas</h1>
          <p>Brainstorm, explore and find your teams next build.</p>

          <Link to='/ideas/new'>
          + ADD IDEA</Link>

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

              <span>
                Difficulty: {idea.difficulty}
              </span>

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
