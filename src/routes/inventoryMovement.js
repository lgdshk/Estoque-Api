const express = require('express')
const ApiInventoryMovement = require('../api/inventoryMovement');
const authMiddleware = require('../middleware/auth');

const MovementRouter = express.Router();

MovementRouter.get('/:inventoryId',authMiddleware(), ApiInventoryMovement.FindAll)
MovementRouter.get('/:inventoryId/:id',authMiddleware(), ApiInventoryMovement.FindById)
MovementRouter.post('/:inventoryId',authMiddleware(), ApiInventoryMovement.Create)
MovementRouter.put('/:inventoryId/:id',authMiddleware(), ApiInventoryMovement.Update)
MovementRouter.delete('/:inventoryId/:id',authMiddleware(), ApiInventoryMovement.Delete)

module.exports = MovementRouter