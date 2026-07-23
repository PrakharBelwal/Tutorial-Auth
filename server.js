import 'dotenv/config'
import app from './src/app.js'
import connectDB from './src/db/db.js'

connectDB()

app.listen(process.env.PORT || 3000, () => {
	console.log(`Server listening on port ${process.env.PORT || 3000}`)
})
