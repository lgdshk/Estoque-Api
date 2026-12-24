const express = require('express')
const ApiInventoryMovement = require('../api/inventoryMovement')

const MovementRouter = express.Router();

MovementRouter.get('/:inventoryId', ApiInventoryMovement.FindAll)
MovementRouter.get('/:inventoryId/:id', ApiInventoryMovement.FindById)
MovementRouter.post('/:inventoryId', ApiInventoryMovement.Create)
MovementRouter.put('/:inventoryId/:id', ApiInventoryMovement.Update)
MovementRouter.delete('/:inventoryId/:id', ApiInventoryMovement.Delete)

module.exports = MovementRouter