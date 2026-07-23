import mongoose from "mongoose"

function connectDB() {
	try {
		mongoose.connect(`${process.env.MONGO_URI}`)
		console.log(`Connected to DB successfully`)
	} catch (err) {
		console.log(`DB connection failed`, err)
	}
}

export default connectDB
