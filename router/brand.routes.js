const { Router } = require("express")
const { getOneBrand, AddBrand, deleteBrand } = require("../controller/brand.controller")

const brandRouter = Router()

brandRouter.get("/get_brand/:id", getOneBrand)
brandRouter.post("/add_brand", AddBrand)
brandRouter.delete("/delete_brand/:id", deleteBrand)

module.exports = brandRouter
