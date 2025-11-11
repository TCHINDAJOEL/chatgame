import router from '@adonisjs/core/services/router'

// Health check
router.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() }
})

// API Routes
router
  .group(() => {
    // Auth routes
    router.post('/auth/register', '#controllers/auth_controller.register')
    router.post('/auth/login', '#controllers/auth_controller.login')
    router.post('/auth/logout', '#controllers/auth_controller.logout')

    // User routes
    router.get('/users', '#controllers/users_controller.index')
    router.get('/users/:id', '#controllers/users_controller.show')
    router.put('/users/:id', '#controllers/users_controller.update')

    // Events routes
    router.get('/events', '#controllers/events_controller.index')
    router.get('/events/:id', '#controllers/events_controller.show')
    router.post('/events', '#controllers/events_controller.store')
    router.put('/events/:id', '#controllers/events_controller.update')
    router.delete('/events/:id', '#controllers/events_controller.destroy')

    // Tickets routes
    router.get('/tickets', '#controllers/tickets_controller.index')
    router.get('/tickets/:id', '#controllers/tickets_controller.show')
    router.post('/tickets', '#controllers/tickets_controller.store')
    router.put('/tickets/:id', '#controllers/tickets_controller.update')
    router.post('/tickets/scan', '#controllers/tickets_controller.scan')
  })
  .prefix('/api')
