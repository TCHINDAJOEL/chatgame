import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from './User.js'
import TicketType from './TicketType.js'
import Ticket from './Ticket.js'
import CustomField from './CustomField.js'

export default class Event extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare organizerId: string

  @column()
  declare name: string

  @column()
  declare description: string

  @column.dateTime()
  declare date: DateTime

  @column.dateTime()
  declare endDate: DateTime | null

  @column()
  declare location: string

  @column()
  declare venueName: string | null

  @column()
  declare capacity: number

  @column()
  declare imageUrl: string | null

  @column()
  declare status: 'draft' | 'published' | 'cancelled' | 'completed'

  @column()
  declare isPrivate: boolean

  @column()
  declare privateLink: string | null

  @column()
  declare googleSheetId: string | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User, {
    foreignKey: 'organizerId',
  })
  declare organizer: BelongsTo<typeof User>

  @hasMany(() => TicketType)
  declare ticketTypes: HasMany<typeof TicketType>

  @hasMany(() => Ticket)
  declare tickets: HasMany<typeof Ticket>

  @hasMany(() => CustomField)
  declare customFields: HasMany<typeof CustomField>
}
