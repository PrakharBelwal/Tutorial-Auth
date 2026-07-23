import cookieParser from 'cookie-parser'
import express from 'express'
import authRoutes from './routes/auth.route.js'
import postRoutes from './routes/post.route.js'

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use('/api/auth', authRoutes)
app.use('/api/posts', postRoutes)

export default app
