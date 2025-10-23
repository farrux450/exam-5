const BrandSchema = require("../schema/brand.schema");

const getOneBrand = async (req, res, next) => {
  try {
    const { id } = req.params;

    const foundedBrand = await BrandSchema.find({brand_id: id})

    if (!foundedBrand) {
      throw CustomErrorHandler.NotFound("Brand not found");
    }

    res.status(200).json(foundedBrand);
  } catch (error) {
    next(error);
  }
};

const AddBrand = async (req, res, next) => {
  try {
    const {
name,
country,
logo,
createdAt
    } = req.body;

    await BrandSchema.create({
name,
country,
logo,
createdAt
    });

    res.status(201).json({
      message: "added new brand",
    });
  } catch (error) {
    next(error);
  }
};

const deleteBrand = async (req, res, next) => {
  try {
    const { id } = req.params;

    const foundedBrand = await BrandSchema.findById(id);

    if (!foundedBrand) {
      throw CustomErrorHandler.NotFound("brand not found");
    }

    await BrandSchema.findByIdAndDelete(id);

    res.status(404).json({
      message: "Deleted brand",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
getOneBrand,
AddBrand,
deleteBrand
};