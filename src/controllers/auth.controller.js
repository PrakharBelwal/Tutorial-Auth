import User from '../models/user.model.js'
import jwt from 'jsonwebtoken'

async function registerUser(req, res) {
	const {userName, email, password} = req.body
	try {
		var user = await User.create({userName, email, password})
	} catch (err) {
		return res.status(409).json({message: "User already exists"})
	}
	const accessToken = jwt.sign({id: user._id}, `${process.env.ACCESS_TOKEN}`)
	res.cookie('accessToken', accessToken)
	res.status(201).json({message: 'User created successfully'})
}

export {registerUser}
