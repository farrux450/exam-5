const CarSchema = require("../schema/car.schema");

const getOneCar = async (req, res, next) => {
  try {
    const { id } = req.params;

    const foundedCar = await CarSchema.find({car_id: id})

    if (!foundedCar) {
      throw CustomErrorHandler.NotFound("Car not found");
    }

    res.status(200).json(foundedCar);
  } catch (error) {
    next(error);
  }
};

const AddCar = async (req, res, next) => {
  try {
    const {
name,
brand,
year,
price,
color,
description,
images,
createdAt
    } = req.body;

    await CarSchema.create({
name,
brand,
year,
price,
color,
description,
images,
createdAt
    });

    res.status(201).json({
      message: "added new car",
    });
  } catch (error) {
    next(error);
  }
};

const deleteCar = async (req, res, next) => {
  try {
    const { id } = req.params;

    const foundedCar = await CarSchema.findById(id);

    if (!foundedCar) {
      throw CustomErrorHandler.NotFound("car not found");
    }

    await CarSchema.findByIdAndDelete(id);

    res.status(404).json({
      message: "Deleted car",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
getOneCar,
AddCar,
deleteCar
};