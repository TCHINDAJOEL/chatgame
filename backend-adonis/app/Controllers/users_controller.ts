import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/User'

export default class UsersController {
  async index({ response }: HttpContext) {
    try {
      const users = await User.query().select(
        'id',
        'email',
        'phone',
        'fullName',
        'role',
        'avatarUrl'
      )
      return response.json(users)
    } catch (error) {
      return response.status(500).json({ error: 'Internal server error' })
    }
  }

  async show({ params, response }: HttpContext) {
    try {
      const user = await User.query()
        .where('id', params.id)
        .select('id', 'email', 'phone', 'fullName', 'role', 'avatarUrl')
        .firstOrFail()

      return response.json(user)
    } catch (error) {
      return response.status(404).json({ error: 'User not found' })
    }
  }

  async update({ params, request, response }: HttpContext) {
    try {
      const user = await User.findOrFail(params.id)
      const data = request.only(['phone', 'fullName', 'avatarUrl'])

      user.merge(data)
      await user.save()

      return response.json(user)
    } catch (error) {
      return response.status(404).json({ error: 'User not found' })
    }
  }
}
