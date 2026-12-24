

class ApiProduct{

    async FindById(req, res){
        try {
            const { id } = req.params
            const Product = {} // await service.findById()
            
            res.status(200).send({ Product })
        } catch (error){
            res.status(500).send({ msg: error.message })
        }
    }

    async FindAll(req, res){
        try {

            const Products = {} // await service.findById()
            
            res.status(200).send({ Products })
        } catch (error){
            res.status(500).send({ msg: error.message })
        }
    }

    async Create(req, res){
        try {
            const { id } = req.params
            const Product = {} // await service.findById()
            
            res.status(200).send({ Product })
        } catch (error){
            res.status(500).send({ msg: error.message })
        }
    }

    async Update(req, res){
        try {
            const { id } = req.params
            const Product = {} // await service.findById()
            
            res.status(200).send({ Product })
        } catch (error){
            res.status(500).send({ msg: error.message })
        }
    }

    async Delete(req, res){
        try {
            const { id } = req.params
            const Product = {} // await service.findById()
            
            res.status(200).send({ Product })
        } catch (error){
            res.status(500).send({ msg: error.message })
        }
    }

}

module.exports = new ApiProduct()