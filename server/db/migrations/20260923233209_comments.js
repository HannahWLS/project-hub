export async function up(knex) {
  return knex.schema.createTable('comments', (table) => {
    table.increments('id')
    table.integer('idea_id').references('ideas.id')
    table.integer('user_id').references('users.id')
    table.string('comment')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('comments')
}
