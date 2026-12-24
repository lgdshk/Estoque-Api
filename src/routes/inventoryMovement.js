const express = require('express')
const ApiInventoryMovement = require('../api/inventoryMovement')

const MovementRouter = express.Router();

MovementRouter.get('/', ApiInventoryMovement.FindAll)
MovementRouter.get('/:id', ApiInventoryMovement.FindById)
MovementRouter.post('/', ApiInventoryMovement.Create)
MovementRouter.put('/:id', ApiInventoryMovement.Update)
MovementRouter.delete('/:id', ApiInventoryMovement.Delete)

module.exports = MovementRouter