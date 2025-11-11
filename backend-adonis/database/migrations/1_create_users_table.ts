import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('uuid_generate_v4()'))
      table.string('email', 255).notNullable().unique()
      table.string('phone', 50).nullable()
      table.string('full_name', 255).notNullable()
      table.string('password', 255).notNullable()
      table
        .enum('role', ['attendee', 'organizer', 'admin'], {
          useNative: true,
          enumName: 'user_role',
        })
        .notNullable()
        .defaultTo('attendee')
      table.string('avatar_url', 500).nullable()
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.timestamp('updated_at', { useTz: true }).notNullable().defaultTo(this.now())
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
    this.raw('DROP TYPE IF EXISTS user_role')
  }
}
