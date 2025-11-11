import type { HttpContext } from '@adonisjs/core/http'
import Ticket from '#models/Ticket'
import { randomUUID } from 'node:crypto'

export default class TicketsController {
  async index({ request, response }: HttpContext) {
    try {
      const { eventId, userId, status } = request.qs()
      const query = Ticket.query()
        .preload('event')
        .preload('ticketType')
        .preload('user')

      if (eventId) {
        query.where('eventId', eventId)
      }

      if (userId) {
        query.where('userId', userId)
      }

      if (status) {
        query.where('status', status)
      }

      const tickets = await query.orderBy('createdAt', 'desc')
      return response.json(tickets)
    } catch (error) {
      return response.status(500).json({ error: 'Internal server error' })
    }
  }

  async show({ params, response }: HttpContext) {
    try {
      const ticket = await Ticket.query()
        .where('id', params.id)
        .preload('event')
        .preload('ticketType')
        .preload('user')
        .firstOrFail()

      return response.json(ticket)
    } catch (error) {
      return response.status(404).json({ error: 'Ticket not found' })
    }
  }

  async store({ request, response }: HttpContext) {
    try {
      const data = request.only([
        'eventId',
        'ticketTypeId',
        'userId',
        'attendeeName',
        'attendeeEmail',
        'attendeePhone',
        'pricePaid',
        'currency',
        'customFields',
      ])

      // Generate unique QR token
      const qrToken = randomUUID()

      const ticket = await Ticket.create({
        ...data,
        qrToken,
        status: 'pending',
      })

      return response.status(201).json(ticket)
    } catch (error) {
      return response.status(500).json({ error: 'Internal server error' })
    }
  }

  async update({ params, request, response }: HttpContext) {
    try {
      const ticket = await Ticket.findOrFail(params.id)
      const data = request.only(['status', 'paymentId', 'scannedAt', 'scannedBy'])

      ticket.merge(data)
      await ticket.save()

      return response.json(ticket)
    } catch (error) {
      return response.status(404).json({ error: 'Ticket not found' })
    }
  }

  async scan({ request, response }: HttpContext) {
    try {
      const { qrToken, scannedByUserId } = request.only(['qrToken', 'scannedByUserId'])

      const ticket = await Ticket.query().where('qrToken', qrToken).firstOrFail()

      if (ticket.status === 'scanned') {
        return response.status(400).json({
          error: 'Ticket already scanned',
          scanResult: 'already_scanned',
        })
      }

      if (ticket.status !== 'paid') {
        return response.status(400).json({
          error: 'Ticket not paid',
          scanResult: 'invalid',
        })
      }

      ticket.status = 'scanned'
      ticket.scannedAt = new Date()
      ticket.scannedBy = scannedByUserId
      await ticket.save()

      return response.json({
        message: 'Ticket scanned successfully',
        scanResult: 'valid',
        ticket,
      })
    } catch (error) {
      return response.status(404).json({
        error: 'Invalid ticket',
        scanResult: 'invalid',
      })
    }
  }
}
