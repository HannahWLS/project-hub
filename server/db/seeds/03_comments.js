/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  //Knex runs seed files alphabetically, so rename to 01_users.js to ensure this runs first, as ideas depend on users

  // ideas depends on users, so clear ideas first
  await knex('comments').del()

  await knex('comments').insert([
    { id: 1, idea_id: 1, user_id: 1, comment: 'This is a great idea!' },
    { id: 2, idea_id: 1, user_id: 2, comment: 'I agree with Josh.' },
    { id: 3, idea_id: 2, user_id: 3, comment: 'What about this approach?' },
    { id: 4, idea_id: 2, user_id: 4, comment: 'That sounds interesting.' },
  ])
}
