import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Ticket from './Ticket.js'
import User from './User.js'

export default class ScanLog extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare ticketId: string

  @column()
  declare scannedByUserId: string

  @column()
  declare scanResult: 'valid' | 'invalid' | 'already_scanned' | 'expired'

  @column({
    prepare: (value: any) => JSON.stringify(value),
    consume: (value: string) => JSON.parse(value),
  })
  declare scanMetadata: any

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @belongsTo(() => Ticket)
  declare ticket: BelongsTo<typeof Ticket>

  @belongsTo(() => User, {
    foreignKey: 'scannedByUserId',
  })
  declare scannedByUser: BelongsTo<typeof User>
}
