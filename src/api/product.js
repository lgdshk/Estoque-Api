const serviceProduct = require("../service/product")

class ApiProduct{

    async FindById(req, res){
        try {
            const organizationId = req.session.organizationId 
            const { id } = req.params
            const Product =  await serviceProduct.FindById(organizationId, id)
            
            res.status(200).send({ Product })
        } catch (error){
            res.status(500).send({ msg: error.message })
        }       
    }

    async FindAll(req, res){
        try {
            const organizationId = req.session.organizationId
            const Products =  await serviceProduct.FindAll(organizationId)
            
            res.status(200).send({ Products })
        } catch (error){
            res.status(500).send({ msg: error.message })
        }
    }

    async Create(req, res){
        try {
            const organizationId = req.session.organizationId
            const { name, description } = req.body
            const Product = await serviceProduct.Create(organizationId, name, description)
            
            res.status(200).send({ Product })
        } catch (error){
            res.status(500).send({ msg: error.message })
        }
    }

    async Update(req, res){
        try {
            const organizationId = req.session.organizationId
            const { id } = req.params
            const { name, description } = req.body
            const Product =  await serviceProduct.Update(organizationId, id, name, description)
            
            res.status(200).send({ Product })
        } catch (error){
            res.status(500).send({ msg: error.message })
        }
    }

    async Delete(req, res){
        try {
            const organizationId = req.session.organizationId
            const { id } = req.params
            const Product =  await serviceProduct.Delete(organizationId, id)
            
            res.status(200).send({ Product })
        } catch (error){
            res.status(500).send({ msg: error.message })
        }
    }

}

module.exports = new ApiProduct()