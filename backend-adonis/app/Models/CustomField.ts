import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Event from './Event.js'

export default class CustomField extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare eventId: string

  @column()
  declare fieldName: string

  @column()
  declare fieldLabel: string

  @column()
  declare fieldType: 'text' | 'email' | 'phone' | 'number' | 'select' | 'textarea'

  @column()
  declare isRequired: boolean

  @column({
    prepare: (value: any) => JSON.stringify(value),
    consume: (value: string) => JSON.parse(value),
  })
  declare options: any

  @column()
  declare orderIndex: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @belongsTo(() => Event)
  declare event: BelongsTo<typeof Event>
}
