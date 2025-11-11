import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'scan_logs'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('uuid_generate_v4()'))
      table.uuid('ticket_id').notNullable().references('id').inTable('tickets').onDelete('CASCADE')
      table
        .uuid('scanned_by_user_id')
        .notNullable()
        .references('id')
        .inTable('users')
        .onDelete('CASCADE')
      table
        .enum('scan_result', ['valid', 'invalid', 'already_scanned', 'expired'], {
          useNative: true,
          enumName: 'scan_result',
        })
        .notNullable()
      table.jsonb('scan_metadata').nullable()
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())

      // Indexes
      table.index('ticket_id', 'idx_scan_logs_ticket')
      table.index('scanned_by_user_id', 'idx_scan_logs_user')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
    this.raw('DROP TYPE IF EXISTS scan_result')
  }
}
