import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/User'
import hash from '@adonisjs/core/services/hash'

export default class AuthController {
  async register({ request, response }: HttpContext) {
    try {
      const data = request.only(['email', 'phone', 'fullName', 'password', 'role'])

      const existingUser = await User.query().where('email', data.email).first()

      if (existingUser) {
        return response.status(400).json({
          error: 'Email already exists',
        })
      }

      const hashedPassword = await hash.make(data.password)
      const user = await User.create({
        ...data,
        password: hashedPassword,
        role: data.role || 'attendee',
      })

      return response.status(201).json({
        message: 'User created successfully',
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
        },
      })
    } catch (error) {
      return response.status(500).json({ error: 'Internal server error' })
    }
  }

  async login({ request, response }: HttpContext) {
    try {
      const { email, password } = request.only(['email', 'password'])

      const user = await User.query().where('email', email).first()

      if (!user || !(await hash.verify(user.password, password))) {
        return response.status(401).json({ error: 'Invalid credentials' })
      }

      return response.json({
        message: 'Login successful',
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
        },
      })
    } catch (error) {
      return response.status(500).json({ error: 'Internal server error' })
    }
  }

  async logout({ response }: HttpContext) {
    return response.json({ message: 'Logout successful' })
  }
}
