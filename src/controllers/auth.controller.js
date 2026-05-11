const usermodel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


async function registerUser(req, res) {
    const { username, email, password, role='user' } = req.body;
    const isUserALreadyExist = await usermodel.findOne(
        { $or: [{ email }, { username }] }
    );
    if (isUserALreadyExist) {
        return res.status(409).json({ message: 'User with this email or username already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await usermodel.create({ username, email, password: hashedPassword, role });
    const token =jwt.sign({ userId: newUser._id, role: newUser.role }, process.env.JWT_SECRET_KEY);
    res.cookie('token', token, { httpOnly: true }).status(201).json({ message: 'User registered successfully', token });
}

async function loginUser(req, res) {
    const {username,email,password}=req.body;
    const user = await usermodel.findOne({ $or: [{ email }, { username }] });
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid password' });
    }
    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET_KEY);
    res.cookie('token', token, { httpOnly: true }).json({ message: 'Login successful', token });
}


module.exports = { registerUser, loginUser };
