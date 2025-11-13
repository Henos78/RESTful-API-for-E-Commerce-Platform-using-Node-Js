const bcrypt = require("bcrypt");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const { readData, writeData, generateId } = require("../db");

// Helper function to validate password strength
function isStrongPassword(password) {
  const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  return strongRegex.test(password);
}

// Register new user function
exports.registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if all fields are provided
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields (username, email, password) are required",
      });
    }

    // Validate email format
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // Validate username (alphanumeric only)
    if (!validator.isAlphanumeric(username)) {
      return res.status(400).json({
        success: false,
        message: "Username must be alphanumeric (no special characters or spaces)",
      });
    }

    // Validate password strength
    if (!isStrongPassword(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 8 chars, include uppercase, lowercase, number, and special character",
      });
    }

    // Read users data
    const users = readData("users");

    // Check if email or username already exists
    if (users.some((u) => u.email === email)) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }
    if (users.some((u) => u.username === username)) {
      return res.status(400).json({
        success: false,
        message: "Username already taken",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user object
    const newUser = {
      id: generateId(),
      username,
      email,
      password: hashedPassword,
      role: "User",
      createdAt: new Date().toISOString(),
    };

    // Save to users.json
    users.push(newUser);
    writeData("users", users);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Login user function
exports.loginUser = (req, res) => {
    try {
      const { email, password } = req.body;
  
      if (!email || !password) {
        return res.status(400).json({ success: false, message: "Email and password are required" });
      }
  
      // Read users from file
      const users = readData("users");
  
      // Check if user exists
      const user = users.find((u) => u.email === email);
      if (!user) {
        return res.status(401).json({ success: false, message: "Invalid email!" });
      }
  
      // Compare password
      const isPasswordValid = bcrypt.compareSync(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ success: false, message: "Invalid password!" });
      }
  
      // Generate JWT
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
      );
  
      return res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: { id: user.id, username: user.username, email: user.email, role: user.role || "User" }
      });
    } catch (error) {
      console.error("Error logging in:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  };
