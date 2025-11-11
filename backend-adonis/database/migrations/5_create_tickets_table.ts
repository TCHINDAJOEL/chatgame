import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'tickets'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('uuid_generate_v4()'))
      table.uuid('event_id').notNullable().references('id').inTable('events').onDelete('CASCADE')
      table
        .uuid('ticket_type_id')
        .notNullable()
        .references('id')
        .inTable('ticket_types')
        .onDelete('CASCADE')
      table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.string('attendee_name', 255).notNullable()
      table.string('attendee_email', 255).notNullable()
      table.string('attendee_phone', 50).notNullable()
      table.string('qr_token', 500).notNullable().unique()
      table
        .enum('status', ['pending', 'paid', 'cancelled', 'scanned'], {
          useNative: true,
          enumName: 'ticket_status',
        })
        .notNullable()
        .defaultTo('pending')
      table.decimal('price_paid', 10, 2).notNullable().defaultTo(0)
      table.string('currency', 3).notNullable().defaultTo('XAF')
      table.string('payment_id', 255).nullable()
      table.jsonb('custom_fields').nullable()
      table.timestamp('scanned_at', { useTz: true }).nullable()
      table.uuid('scanned_by').nullable().references('id').inTable('users')
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.timestamp('updated_at', { useTz: true }).notNullable().defaultTo(this.now())

      // Indexes
      table.index('event_id', 'idx_tickets_event')
      table.index('user_id', 'idx_tickets_user')
      table.index('qr_token', 'idx_tickets_qr_token')
      table.index('status', 'idx_tickets_status')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
    this.raw('DROP TYPE IF EXISTS ticket_status')
  }
}
