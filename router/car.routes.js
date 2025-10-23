const { Router } = require("express")
const { getOneCar, AddCar, deleteCar } = require("../controller/car.controller")

const carRouter = Router()

carRouter.get("/get_car/:id", getOneCar)
carRouter.post("/add_car", AddCar)
carRouter.delete("/delete_car/:id", deleteCar)

module.exports = carRouter
