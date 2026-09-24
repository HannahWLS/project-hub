/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('ideas').del()
  await knex('ideas').insert([
    {
      id: 1,
      user_id: 1,
      name: 'Josh',
      emoji: '🚀',
      title: 'Plant Care Tracker',
      description_short: 'Track plants and watering schedules.',
      description_long:
        "Track your plants and watering schedules. Get reminders when it's time to water, fertilise, or repot. Log growth with photos and notes over time.",
      difficulty: 3,
    },
    {
      id: 2,
      user_id: 2,
      name: 'Sohaimy',
      emoji: '🚀',
      title: 'RECIPE ROULETTE',
      description_short:
        "Spin for a random recipe based on what's in your fridge.",
      description_long: 'xxxx',
      difficulty: 2,
    },
  ])
}
