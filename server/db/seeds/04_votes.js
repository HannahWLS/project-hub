/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  //Knex runs seed files alphabetically, so rename to 01_users.js to ensure this runs first, as ideas depend on users

  // ideas depends on users, so clear ideas first
  await knex('votes').del()

  await knex('votes').insert([
    { id: 1, idea_id: 1, user_id: 1 },
    { id: 2, idea_id: 1, user_id: 2 },
  ])
}
