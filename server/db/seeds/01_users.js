/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  //Knex runs seed files alphabetically, so rename to 01_users.js to ensure this runs first, as ideas depend on users

  // ideas depends on users, so clear ideas first

  await knex('votes').del()
  await knex('comments').del()
  await knex('similar_projects').del()
  await knex('ideas').del()
  await knex('users').del()

  await knex('users').insert([
    { id: 1, name: 'Josh' },
    { id: 2, name: 'Sam' },
    { id: 3, name: 'Hannah' },
    { id: 4, name: 'Dylan' },
    { id: 5, name: 'Sohaimy' },
  ])
}
