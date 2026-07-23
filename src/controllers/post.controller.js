import Post from '../models/post.model.js'
import jwt from 'jsonwebtoken'

function createPost(req, res) {
	const {accessToken} = req.cookies
	if(!accessToken){
		return res.status(401).json({message: 'Unauthorized'})
	}
	try {
		const decoded = jwt.verify(accessToken, `${process.env.ACCESS_TOKEN}`)
	} catch (err) {
		return res.status(401).json({message: 'Unauthorized'})
	}
	const {image, caption} = req.body
	const post = Post.create({image, caption})
	res.status(201).json({message: 'Post created successfully'})
}

export {createPost}
