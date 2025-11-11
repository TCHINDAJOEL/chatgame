import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'custom_fields'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('uuid_generate_v4()'))
      table.uuid('event_id').notNullable().references('id').inTable('events').onDelete('CASCADE')
      table.string('field_name', 255).notNullable()
      table.string('field_label', 255).notNullable()
      table
        .enum('field_type', ['text', 'email', 'phone', 'number', 'select', 'textarea'], {
          useNative: true,
          enumName: 'custom_field_type',
        })
        .notNullable()
      table.boolean('is_required').defaultTo(false)
      table.jsonb('options').nullable()
      table.integer('order_index').notNullable().defaultTo(0)
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
    this.raw('DROP TYPE IF EXISTS custom_field_type')
  }
}
