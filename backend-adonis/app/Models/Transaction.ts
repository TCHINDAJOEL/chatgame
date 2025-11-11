import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Ticket from './Ticket.js'
import User from './User.js'

export default class Transaction extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare ticketId: string

  @column()
  declare userId: string

  @column()
  declare amount: number

  @column()
  declare currency: string

  @column()
  declare paymentProvider: 'flutterwave' | 'cinetpay'

  @column()
  declare paymentMethod: 'mtn_mobile_money' | 'orange_money' | 'card'

  @column()
  declare providerTransactionId: string

  @column()
  declare status: 'pending' | 'successful' | 'failed' | 'refunded'

  @column({
    prepare: (value: any) => JSON.stringify(value),
    consume: (value: string) => JSON.parse(value),
  })
  declare metadata: any

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Ticket)
  declare ticket: BelongsTo<typeof Ticket>

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}
