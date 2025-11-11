import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Event from './Event.js'
import TicketType from './TicketType.js'
import User from './User.js'
import Transaction from './Transaction.js'
import ScanLog from './ScanLog.js'

export default class Ticket extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare eventId: string

  @column()
  declare ticketTypeId: string

  @column()
  declare userId: string

  @column()
  declare attendeeName: string

  @column()
  declare attendeeEmail: string

  @column()
  declare attendeePhone: string

  @column()
  declare qrToken: string

  @column()
  declare status: 'pending' | 'paid' | 'cancelled' | 'scanned'

  @column()
  declare pricePaid: number

  @column()
  declare currency: string

  @column()
  declare paymentId: string | null

  @column({
    prepare: (value: any) => JSON.stringify(value),
    consume: (value: string) => JSON.parse(value),
  })
  declare customFields: any

  @column.dateTime()
  declare scannedAt: DateTime | null

  @column()
  declare scannedBy: string | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Event)
  declare event: BelongsTo<typeof Event>

  @belongsTo(() => TicketType)
  declare ticketType: BelongsTo<typeof TicketType>

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @hasMany(() => Transaction)
  declare transactions: HasMany<typeof Transaction>

  @hasMany(() => ScanLog)
  declare scanLogs: HasMany<typeof ScanLog>
}
