export async function up(knex) {
  return knex.schema.createTable('similar_projects', (table) => {
    table.increments('id')
    table.integer('idea_id').references('ideas.id')
    table.string('name')
    table.string('url')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('similar_projects')
}
