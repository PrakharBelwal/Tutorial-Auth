import mongoose from 'mongoose'

const postModel = new mongoose.Schema({
	image: String,
	caption: String
})

const Post = mongoose.model('post', postModel)

export default Post
