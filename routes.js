const express = require('express')
const { registerController, loginUser, googleLoginApi } = require('./controllers/AuthController')
const jwtMiddleware = require('./middlewares/jwtMiddleware')
const jwtAdminMiddleware = require('./middlewares/jwtAdminMiddleware')
const multerConfig = require('./middlewares/multerMiddleware')
const { updateProfile, getAllUsers, deleteUser } = require('./controllers/userController')
const multer = require('multer')
const { addBook, getAllBooks, getSingleBook, getLimitedBooks, buyBook, getUserBroughtBooks, getUserSellBooks, deleteBooks } = require('./controllers/bookController')
const routes = new express.Router()

routes.post('/register',registerController)
routes.post('/login',loginUser)
routes.post('/googleLogin',googleLoginApi)
routes.post('/updateProfile',jwtMiddleware,multerConfig.single('profilePic'),updateProfile)
routes.post('/addBook',jwtMiddleware,multerConfig
    .array('uploadedImages'),addBook
)
routes.get('/getAllBooks',jwtMiddleware,getAllBooks)
routes.get('/:id/getBook',jwtMiddleware,getSingleBook)
routes.get('/getLimitedBooks',getLimitedBooks)
routes.patch('/:id/buyBook',jwtMiddleware,buyBook)
routes.get('/getUserBroughtBooks',jwtMiddleware,getUserBroughtBooks)
routes.get('/getUserSellBooks',jwtMiddleware,getUserSellBooks)
routes.delete('/:id/deleteBooks',jwtMiddleware,deleteBooks)
//admin
routes.get('/getAllUsers',jwtAdminMiddleware,getAllUsers)
routes.delete('/:id/deleteUser',jwtAdminMiddleware,deleteUser)
module.exports = routes

