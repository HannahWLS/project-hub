/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  //Knex runs seed files alphabetically, so rename to 01_users.js to ensure this runs first, as ideas depend on users

  // ideas depends on users, so clear ideas first
  await knex('similar_projects').del()

  await knex('similar_projects').insert([
    {
      id: 1,
      idea_id: 1,
      name: 'Similar Project 1',
      url: 'https://example.com/similar-project-1',
    },
    {
      id: 2,
      idea_id: 2,
      name: 'Similar Project 2',
      url: 'https://example.com/similar-project-2',
    },
  ])
}
