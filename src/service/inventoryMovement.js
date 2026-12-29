const modelInventory = require("../model/inventoryMovement")
const product = require("../model/product")

const movementsTypes = ['out', 'in']

class ServiceInventoryMovement{
    async FindById( inventoryId,  id, transaction){
        return modelInventory.findOne(
            {where: { inventoryId, id}},
            { transaction }
        )
    }

    async FindAll( inventoryId, transaction){
        return modelInventory.findAll(
            { where: { inventoryId}, include: {model: product}  },
            { transaction}
        )
    }

    async Create( userId, inventoryId, type, amount, productId, transaction){
        if (!userId){
            throw new Error("Favor informar o campo userId")
        } else if (!inventoryId){
            throw new Error("Favor informar o campo inventoryId")
        } else if (!type || !movementsTypes.includes(type)){
            throw new Error("Informe o tipo de movimentação corretamente")
        } else if (!amount){
            throw new Error("Favor informar o campo quantidade")
        } else if (!productId){
            throw new Error("Favor informar o campo de id do produto")
        } 
        
        return modelInventory.create(
            {  userId, inventoryId, type, amount, productId },
            { transaction }
        )
    }

    async Update( inventoryId, id, type, amount, transaction){
        const oldInventoryMovement = await this.FindById( inventoryId, id)

        if(!oldInventoryMovement){
            throw new Error("Movimentação não encontrada")
        }

        if (type && !movementsTypes.includes(type)){
            throw new Error("Informe o tipo de movimentação corretamente")
        }

        oldInventoryMovement.type = type || oldInventoryMovement.type
        oldInventoryMovement.amount = amount || oldInventoryMovement.amount

        return oldInventoryMovement.save( { transaction })
    }

    async Delete( inventoryId, id, transaction){
        const oldInventoryMovement = await this.FindById( inventoryId, id)

        if(!oldInventoryMovement){
            throw new Error("Movimentação não encontrada")
        }

        await oldInventoryMovement.destroy({ transaction })
    }
}

module.exports = new ServiceInventoryMovement()