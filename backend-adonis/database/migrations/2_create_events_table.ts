import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'events'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('uuid_generate_v4()'))
      table.uuid('organizer_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.string('name', 255).notNullable()
      table.text('description').notNullable()
      table.timestamp('date', { useTz: true }).notNullable()
      table.timestamp('end_date', { useTz: true }).nullable()
      table.string('location', 500).notNullable()
      table.string('venue_name', 255).nullable()
      table.integer('capacity').notNullable().checkPositive()
      table.string('image_url', 500).nullable()
      table
        .enum('status', ['draft', 'published', 'cancelled', 'completed'], {
          useNative: true,
          enumName: 'event_status',
        })
        .notNullable()
        .defaultTo('draft')
      table.boolean('is_private').defaultTo(false)
      table.string('private_link', 255).nullable().unique()
      table.string('google_sheet_id', 255).nullable()
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.timestamp('updated_at', { useTz: true }).notNullable().defaultTo(this.now())

      // Indexes
      table.index('organizer_id', 'idx_events_organizer')
      table.index('status', 'idx_events_status')
      table.index('date', 'idx_events_date')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
    this.raw('DROP TYPE IF EXISTS event_status')
  }
}
