const express = require("express"); // Change to CommonJS import
const dotEnv = require("dotenv"); // Change to CommonJS import
const mongoose = require("mongoose"); // Change to CommonJS import
const signupRoutes = require("./routes/signupRouter"); // Remove .js extension
const bodyParser = require("body-parser"); // Change to CommonJS import
const cors =require("cors");
const productRoutes = require('./routes/productRouter');
const customerRoutes = require('./routes/customerroutes');
const farmerRoutes=require('./routes/farmerroutes');

const app = express();
const PORT = process.env.PORT || 5000;

dotEnv.config();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
     console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log(`${error}`);
  });

app.use('/signups', signupRoutes);
app.use('/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/farmers', farmerRoutes);






app.listen(PORT, () => {
  console.log(`Server started and running on port ${PORT}`);
});
