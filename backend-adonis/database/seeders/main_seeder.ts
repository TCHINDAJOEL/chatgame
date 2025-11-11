import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/User'
import Event from '#models/Event'
import TicketType from '#models/TicketType'
import hash from '@adonisjs/core/services/hash'
import { DateTime } from 'luxon'

export default class extends BaseSeeder {
  async run() {
    // Create users
    const [admin, organizer, attendee] = await User.createMany([
      {
        email: 'admin@events.local',
        phone: '+237600000001',
        fullName: 'Admin User',
        password: await hash.make('password123'),
        role: 'admin',
      },
      {
        email: 'organizer@events.local',
        phone: '+237600000002',
        fullName: 'Event Organizer',
        password: await hash.make('password123'),
        role: 'organizer',
      },
      {
        email: 'attendee@events.local',
        phone: '+237600000003',
        fullName: 'John Attendee',
        password: await hash.make('password123'),
        role: 'attendee',
      },
    ])

    // Create events
    const event1 = await Event.create({
      organizerId: organizer.id,
      name: 'Tech Conference 2024',
      description: 'Une conférence technologique majeure avec des speakers internationaux',
      date: DateTime.now().plus({ days: 30 }),
      endDate: DateTime.now().plus({ days: 31 }),
      location: 'Douala, Cameroon',
      venueName: 'Palais des Congrès',
      capacity: 500,
      imageUrl: 'https://via.placeholder.com/800x400',
      status: 'published',
      isPrivate: false,
    })

    const event2 = await Event.create({
      organizerId: organizer.id,
      name: 'Music Festival 2024',
      description: 'Le plus grand festival de musique de l\'année',
      date: DateTime.now().plus({ days: 60 }),
      endDate: DateTime.now().plus({ days: 62 }),
      location: 'Yaoundé, Cameroon',
      venueName: 'Palais des Sports',
      capacity: 2000,
      imageUrl: 'https://via.placeholder.com/800x400',
      status: 'published',
      isPrivate: false,
    })

    // Create ticket types for event1
    await TicketType.createMany([
      {
        eventId: event1.id,
        name: 'Standard',
        description: 'Accès standard à la conférence',
        price: 50000,
        currency: 'XAF',
        quantityAvailable: 300,
        quantitySold: 0,
        isFree: false,
      },
      {
        eventId: event1.id,
        name: 'VIP',
        description: 'Accès VIP avec rencontre avec les speakers',
        price: 150000,
        currency: 'XAF',
        quantityAvailable: 100,
        quantitySold: 0,
        isFree: false,
      },
      {
        eventId: event1.id,
        name: 'Étudiant',
        description: 'Tarif étudiant (carte étudiante requise)',
        price: 25000,
        currency: 'XAF',
        quantityAvailable: 100,
        quantitySold: 0,
        isFree: false,
      },
    ])

    // Create ticket types for event2
    await TicketType.createMany([
      {
        eventId: event2.id,
        name: 'Early Bird',
        description: 'Tarif préférentiel pour les premiers inscrits',
        price: 30000,
        currency: 'XAF',
        quantityAvailable: 500,
        quantitySold: 0,
        isFree: false,
      },
      {
        eventId: event2.id,
        name: 'Regular',
        description: 'Billet standard',
        price: 50000,
        currency: 'XAF',
        quantityAvailable: 1000,
        quantitySold: 0,
        isFree: false,
      },
      {
        eventId: event2.id,
        name: 'VIP Backstage',
        description: 'Accès VIP avec visite des coulisses',
        price: 200000,
        currency: 'XAF',
        quantityAvailable: 100,
        quantitySold: 0,
        isFree: false,
      },
    ])
  }
}
