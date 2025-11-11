import type { HttpContext } from '@adonisjs/core/http'
import Event from '#models/Event'

export default class EventsController {
  async index({ request, response }: HttpContext) {
    try {
      const { status, isPrivate } = request.qs()
      const query = Event.query().preload('organizer').preload('ticketTypes')

      if (status) {
        query.where('status', status)
      }

      if (isPrivate !== undefined) {
        query.where('isPrivate', isPrivate === 'true')
      }

      const events = await query.orderBy('date', 'asc')
      return response.json(events)
    } catch (error) {
      return response.status(500).json({ error: 'Internal server error' })
    }
  }

  async show({ params, response }: HttpContext) {
    try {
      const event = await Event.query()
        .where('id', params.id)
        .preload('organizer')
        .preload('ticketTypes')
        .preload('customFields')
        .firstOrFail()

      return response.json(event)
    } catch (error) {
      return response.status(404).json({ error: 'Event not found' })
    }
  }

  async store({ request, response }: HttpContext) {
    try {
      const data = request.only([
        'organizerId',
        'name',
        'description',
        'date',
        'endDate',
        'location',
        'venueName',
        'capacity',
        'imageUrl',
        'status',
        'isPrivate',
        'googleSheetId',
      ])

      const event = await Event.create(data)
      return response.status(201).json(event)
    } catch (error) {
      return response.status(500).json({ error: 'Internal server error' })
    }
  }

  async update({ params, request, response }: HttpContext) {
    try {
      const event = await Event.findOrFail(params.id)
      const data = request.only([
        'name',
        'description',
        'date',
        'endDate',
        'location',
        'venueName',
        'capacity',
        'imageUrl',
        'status',
        'isPrivate',
        'googleSheetId',
      ])

      event.merge(data)
      await event.save()

      return response.json(event)
    } catch (error) {
      return response.status(404).json({ error: 'Event not found' })
    }
  }

  async destroy({ params, response }: HttpContext) {
    try {
      const event = await Event.findOrFail(params.id)
      await event.delete()

      return response.json({ message: 'Event deleted successfully' })
    } catch (error) {
      return response.status(404).json({ error: 'Event not found' })
    }
  }
}
