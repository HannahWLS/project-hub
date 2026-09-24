/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  //Knex runs seed files alphabetically, so rename to 01_users.js to ensure this runs first, as ideas depend on users

  // ideas depends on users, so clear ideas first
  await knex('capabilities').del()

  await knex('capabilities').insert([
    { id: 1, name: 'React' },
    { id: 2, name: 'TypeScript' },
    { id: 3, name: 'Express' },
  ])
}
