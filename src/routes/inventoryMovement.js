const express = require('express')

const MovementRouter = express.Router();

MovementRouter.get('/', () => {})
MovementRouter.get('/:id', () => {})
MovementRouter.post('/', () => {})
MovementRouter.put('/:id', () => {})
MovementRouter.delete('/:id', () => {})

module.exports = MovementRouter