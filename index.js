import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/orders")
  .then(() => console.log("DB connected successfully!"))
  .catch((error) => console.error("DB connection error:", error));

// ====================
// Product Section
// ====================

const productSchema = new mongoose.Schema({
  title: String,
  category: String,
  price: Number,
  rating: { rate: Number, count: Number },
  description: String,
  image: String,
  id: Number,
});

const productCollection = mongoose.model("products", productSchema);

app.post("/addProducts", (req, res) => {
  console.log("Product data from frontend:", req.body);

  productCollection.findOne({ id: req.body.id }).then((existingProduct) => {
    if (existingProduct) {
      res.send("Item is already added!");
    } else {
      const newProduct = new productCollection(req.body);
      newProduct.save().then((savedProduct) => {
        if (savedProduct) {
          res.send("Product added successfully!");
        } else {
          res.send("Please try again.");
        }
      });
    }
  });
});

// ====================
// User Signup Section
// ====================

const signUpSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const signupCollection = mongoose.model("users", signUpSchema);

app.post("/signup", (req, res) => {
  signupCollection.findOne({ email: req.body.email }).then((existingUser) => {
    if (existingUser) {
      res.send("Email id is already in use. Please try another one!");
    } else {
      const newUser = new signupCollection(req.body);
      newUser.save().then((createdUser) => {
        if (createdUser) {
          res.send("Account Created Successfully!");
        } else {
          res.send("Something went wrong. Please try again.");
        }
      });
    }
  });
});

// ====================
// User Login Section
// ====================

app.post("/login", (req, res) => {
  console.log("Login attempt:", req.body);

  signupCollection.findOne({
    email: req.body.email,
    password: req.body.password.toString(),
  })
    .then((user) => {
      if (user) {
        res.send("loginSuccess");
      } else {
        res.send("invalid credentials");
      }
    })
    .catch((error) => {
      console.error("Login error:", error);
      res.status(500).send("Server error");
    });
});

// ====================
// Donor Registration Section
// ====================

const donorSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  bloodType: String,
  password: String,
});

const donorCollection = mongoose.model("donors", donorSchema);

app.post("/register-donor", async (req, res) => {
  try {
    const { name, email, phone, bloodType, password } = req.body;

    // Check if donor already exists
    const existingDonor = await donorCollection.findOne({ email });
    if (existingDonor) {
      return res.send("Email already registered as donor!");
    }

    // Create new donor
    const newDonor = new donorCollection({ name, email, phone, bloodType, password });
    await newDonor.save();

    // Always create corresponding user account if not exists
    const existingUser = await signupCollection.findOne({ email });
    if (!existingUser) {
      const newUser = new signupCollection({ name, email, password });
      await newUser.save();
    }

    res.send("Donor registered successfully!");
  } catch (error) {
    console.error("Error registering donor:", error);
    res.status(500).send("Server error during registration.");
  }
});

// ====================
// Server Start
// ====================

app.listen(8000, () => {
  console.log("Server is running on http://localhost:8000");
});
