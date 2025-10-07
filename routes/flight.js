const express = require('express')
const router = express.Router()
const { Flight } = require('../models')


router.post('/', async (req, res) => {
  try {
    const flight = await Flight.create(req.body)
    res.status(201).json(flight)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})


router.get('/', async (req, res) => {
  try {
    const flights = await Flight.findAll()
    res.json(flights)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})


router.get('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByPk(req.params.id)
    if (!flight) return res.status(404).json({ error: 'Flight not found' })
    res.json(flight)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})


router.put('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByPk(req.params.id)
    if (!flight) return res.status(404).json({ error: 'Flight not found' })
    await flight.update(req.body)
    res.json(flight)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})


router.delete('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByPk(req.params.id)
    if (!flight) return res.status(404).json({ error: 'Flight not found' })
    await flight.destroy()
    res.json({ message: 'Flight deleted' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router
