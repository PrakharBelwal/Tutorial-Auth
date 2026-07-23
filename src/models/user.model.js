import mongoose from 'mongoose'

const userModel = new mongoose.Schema({
	userName: String,
	email: {
		type: String,
		unique: true
	},
	password: String
})

const User = mongoose.model('user', userModel)

export default User
