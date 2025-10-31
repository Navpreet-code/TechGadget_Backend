import express from 'express';
import cors from 'cors';
import colors from 'colors';
import mongoose from 'mongoose';
import User_Router from './Routers/User_Router.js';
import Product_Router from './Routers/Product_Router.js';
import Cart_Router from './Routers/Cart_Router.js';
import Address_Router from './Routers/Address_Router.js';
import Payment_Router from './Routers/Payment_Router.js';
import Admin_Router from './Routers/Admin_Router.js';
import Contact_Router from "./Routers/Contact_Router.js"; 
import Review_Router from "./Routers/Review_Router.js"; 


const app = express();
const PORT = 3000;

// ✅ Connect to MongoDB
mongoose.connect('mongodb+srv://navpreetsinghcse:Navkajalcse@techdb.xwk7lbd.mongodb.net/?retryWrites=true&w=majority&appName=TechDB')
  .then(() => {
    console.log("MongoDB is Connected Successfully!!".bgGreen);
  })
  .catch((err) => {
    console.log("Database Connectivity Error".red, err);
  });

// ✅ Apply middleware BEFORE routes
app.use(cors({
  origin: "http://localhost:5173", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

// ✅ Define routes AFTER middleware
app.use('/api/User', User_Router);
app.use('/api/Product', Product_Router);
app.use('/api/Cart', Cart_Router);
app.use('/api/Address', Address_Router);
app.use('/api/Payment', Payment_Router);
app.use('/api/Admin', Admin_Router);
app.use("/api/Contact", Contact_Router);
app.use("/api/Reviews", Review_Router);


app.listen(PORT, () => {
  console.log(`Server is Running on PORT ${PORT}`.blue);
});
