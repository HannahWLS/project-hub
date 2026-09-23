/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('users').del()
  await knex('users').insert([
    { id: 1, name: 'Josh' },
    { id: 2, name: 'Sam' },
    { id: 3, name: 'Hannah' },
    { id: 4, name: 'Dylan' },
    { id: 5, name: 'Sohaimy' },
  ])
}
