/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  // Deletes ALL existing entries

  await knex('ideas').insert([
    {
      id: 1,
      user_id: 1,
      name: 'Josh',
      emoji: '🧙‍♂️',
      title: 'The Git Man of All Git Men™',
      description_short:
        'When Git says everything is on fire, Josh somehow knows exactly which command to type.',
      description_long:
        'The Git Man of All Git Men™ is deployed whenever someone says “ummm… I think I’ve broken Git.” Armed with an alarming number of commands nobody else remembers, Josh can rescue rogue branches, untangle merge conflicts, locate commits that have vanished into the abyss, and somehow explain what rebase does for the 47th time. Features include automatic detection of uncommitted changes, emergency branch recovery, and the legendary ability to look at a terrifying terminal error and simply say “yeah, easy fix.” Nobody really knows what Josh is doing. We just trust the Git Man.',
      difficulty: 5,
    },
    {
      id: 2,
      user_id: 2,
      name: 'Sohaimy',
      emoji: '🏃',
      title: 'Stay In The Sprint™',
      description_short:
        'A revolutionary Agile tool that reminds the team to work on the sprint they actually planned.',
      description_long:
        'Stay In The Sprint™ is Sohaimy’s groundbreaking Agile Facilitator system designed to solve one critical problem: getting us to focus on the sprint we literally just talked about. The moment someone starts working on next sprint, inventing new features, fixing something completely unrelated, or says “while we’re here, we could also…”, Sohaimy appears with a gentle but increasingly desperate reminder: “Can we focus on THIS sprint?” Includes scope-creep detection, a “that’s next sprint” alarm, and automatic redirection back to the board when everyone inevitably forgets what we agreed on five minutes ago.',
      difficulty: 3,
    },
    {
      id: 3,
      user_id: 3,
      name: 'Sam',
      emoji: '😎',
      title: 'Boss Man Project',
      description_short:
        'For big boss energy, questionable ideas, and getting extremely important stuff done.',
      description_long:
        'Boss Man’s Project is the world’s most unnecessarily powerful app for doing boss-level stuff. Plan world domination, approve extremely important ideas, delegate jobs you definitely could have done yourself, and keep track of whatever it was you were supposed to be doing before you got distracted. Featuring cutting-edge technology such as buttons, lists, and probably a database, Boss Man’s Project is built for big ideas, questionable decisions, excessive confidence, and absolutely no meetings that could have been an email.',
      difficulty: 2,
    },

    {
      id: 4,
      user_id: 4,
      name: 'Hannah',
      emoji: '✨',
      title: 'Just One Tiny CSS Change',
      description_short:
        'Spend six hours fixing something that was only two pixels out.',
      description_long:
        'Just One Tiny CSS Change is the essential tool for developers who physically cannot move on when a button is three pixels too far to the left. What starts as a quick padding adjustment soon becomes a complete redesign involving twelve Tailwind classes, three breakpoints and an existential crisis over whether gap-4 or gap-5 feels more balanced. Features include “Why isn’t this centred?”, compulsive browser resizing, and the ability to rebuild an entire component because the border radius just wasn’t quite right.',
      difficulty: 3,
    },
    {
      id: 5,
      user_id: 5,
      name: 'Dylan',
      emoji: '🧠',
      title: 'The Code Whisperer™',
      description_short:
        'Give him a broken function, three mystery errors and five minutes. Somehow it just works.',
      description_long:
        'The Code Whisperer™ is an advanced debugging system powered entirely by Dylan casually knowing how to fix things the rest of us have been staring at for the last 45 minutes. Simply provide a terrifying error message, a function that definitely worked yesterday, or several hundred lines of questionable code and wait for the inevitable “oh, I think I know what it is.” Features include suspiciously fast problem solving, the ability to understand error messages written in what appears to be another language, and casually producing code that actually works on the first try. We’re not entirely convinced Dylan isn’t secretly three senior developers in a trench coat.',
      difficulty: 5,
    },
  ])
}
