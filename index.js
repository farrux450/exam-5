const express = require('express')
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const brandRouter = require('./router/brand.routes');
const carRouter = require('./router/car.routes');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4001;

app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connect to db"))
  .catch((err) => console.log("error Mongodb:", err.message));

  //////Router
  app.use(brandRouter)
app.use(carRouter)



app.listen(PORT, () => {
    console.log("Server is running at: ", PORT);
})