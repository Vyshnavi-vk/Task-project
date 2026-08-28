const asyncHandler = require("express-async-handler")
const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const signup = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    res.status(400).json({message:"Name, email and password are required"})
  }

  const existingUser = await User.findOne({ email })

  if (existingUser) {
    res.status(400).json({message:"User already exists"})
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await User.create({
    name,
    email,
    password: hashedPassword
  })

  res.status(201).json({
    message: "User registered successfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  })
})

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    res.status(400).json({message:"Email and password are required"})
  }

  const user = await User.findOne({ email })

  if (!user) {
    res.status(404).json({message:"Invalid email or password"})
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password)

  if (!isPasswordMatch) {
    res.status(401).json({message:"Invalid email or password"})
  }

  const token = jwt.sign({userId: user._id},process.env.JWT_SECRET,
    {
      expiresIn: "1d"
    }
  )

  res.status(200).json({
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  })
})

module.exports = {signup, login}