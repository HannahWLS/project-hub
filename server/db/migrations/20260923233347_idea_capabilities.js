export async function up(knex) {
  return knex.schema.createTable('idea_capabilities', (table) => {
    table.increments('id')
    table.integer('idea_id').references('ideas.id')
    table.integer('capability_id').references('capabilities.id')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('idea_capabilities')
}
