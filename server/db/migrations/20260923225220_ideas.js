export async function up(knex) {
  return knex.schema.createTable('ideas', (table) => {
    table.increments('id')
    table.integer('user_id').references('users.id')
    table.string('name')
    table.string('emoji')
    table.string('title')
    table.string('description_short')
    table.string('description_long')
    table.integer('difficulty')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('ideas')
}
