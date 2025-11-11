import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'transactions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('uuid_generate_v4()'))
      table.uuid('ticket_id').notNullable().references('id').inTable('tickets').onDelete('CASCADE')
      table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.decimal('amount', 10, 2).notNullable().checkBetween([0, 999999999])
      table.string('currency', 3).notNullable().defaultTo('XAF')
      table
        .enum('payment_provider', ['flutterwave', 'cinetpay'], {
          useNative: true,
          enumName: 'payment_provider',
        })
        .notNullable()
      table
        .enum('payment_method', ['mtn_mobile_money', 'orange_money', 'card'], {
          useNative: true,
          enumName: 'payment_method',
        })
        .notNullable()
      table.string('provider_transaction_id', 255).notNullable()
      table
        .enum('status', ['pending', 'successful', 'failed', 'refunded'], {
          useNative: true,
          enumName: 'transaction_status',
        })
        .notNullable()
        .defaultTo('pending')
      table.jsonb('metadata').nullable()
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.timestamp('updated_at', { useTz: true }).notNullable().defaultTo(this.now())

      // Indexes
      table.index('ticket_id', 'idx_transactions_ticket')
      table.index('user_id', 'idx_transactions_user')
      table.index('status', 'idx_transactions_status')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
    this.raw('DROP TYPE IF EXISTS payment_provider')
    this.raw('DROP TYPE IF EXISTS payment_method')
    this.raw('DROP TYPE IF EXISTS transaction_status')
  }
}
