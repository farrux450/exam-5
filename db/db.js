const mongoose = require("mongoose")

async function ConnectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI).then(() => console.log("Connected to db"))
    .catch((error) => console.log(error))
  } catch (error) {
    resizeBy.status(500).json({
      message: error.message
    })
  }
}

module.exports = ConnectDB