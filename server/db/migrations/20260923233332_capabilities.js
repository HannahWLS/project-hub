export async function up(knex) {
  return knex.schema.createTable('capabilities', (table) => {
    table.increments('id').references('capabilities.id')
    table.string('name')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('capabilities')
}
