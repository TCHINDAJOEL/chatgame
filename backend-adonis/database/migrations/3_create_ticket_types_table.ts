import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'ticket_types'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('uuid_generate_v4()'))
      table.uuid('event_id').notNullable().references('id').inTable('events').onDelete('CASCADE')
      table.string('name', 255).notNullable()
      table.text('description').nullable()
      table.decimal('price', 10, 2).notNullable().defaultTo(0).checkBetween([0, 999999999])
      table.string('currency', 3).notNullable().defaultTo('XAF')
      table
        .integer('quantity_available')
        .notNullable()
        .checkBetween([0, 2147483647])
      table.integer('quantity_sold').notNullable().defaultTo(0).checkBetween([0, 2147483647])
      table.boolean('is_free').defaultTo(false)
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.timestamp('updated_at', { useTz: true }).notNullable().defaultTo(this.now())

      // Check constraint
      this.raw(
        'ALTER TABLE ticket_types ADD CONSTRAINT check_quantity CHECK (quantity_sold <= quantity_available)'
      )

      // Index
      table.index('event_id', 'idx_ticket_types_event')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
