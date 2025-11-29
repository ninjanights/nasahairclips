import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Apoduser from "../models/user.js";

// sign up control
export const signUpController = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await Apoduser.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already exists" });

    const hashedPass = await bcrypt.hash(password, 8);

    const newUser = new Apoduser({
      username,
      email,
      password: hashedPass,
    });
    await newUser.save();
    res.status(201).json({
      success: true,
      message: "User created successfully",
    });
  } catch (e) {
    res.status(500).json({
      error: e.message,
    });
  }
};

// log in control
export const logInController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Apoduser.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
      },
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// delete acc Controller
export const deleteAccountController = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { password } = req.body;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorizer user" });
    }
    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    // finding user
    const user = await Apoduser.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // verify pass
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect password" });
    }
    await Apoduser.findByIdAndDelete(userId);

    return res.status(200).json({ message: "Account deleted successfully" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// check username (if it's available)
export const checkUsernameController = async (req, res) => {
  try {
    const { username } = req.query;
    if (!username)
      return res
        .status(400)
        .json({ available: false, message: "Username is required" });

    const exists = await Apoduser.findOne({ username });
    if (exists) {
      return res.json({ available: false, message: "Username already exists" });
    }
    res.json({ available: true });
  } catch (e) {
    res.status(500).json({ available: false, error: e.message });
  }
};

// check email availability
export const checkEmailController = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email)
      return res
        .status(400)
        .json({ available: false, message: "Email is required" });
    const exists = await Apoduser.findOne({ email });
    if (exists) {
      return res.json({ available: false, message: "Email already registerd" });
    }
    res.json({ available: true });
  } catch (e) {
    res.status(500).json({ available: false, error: e.message });
  }
};
