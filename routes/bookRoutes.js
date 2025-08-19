const express = require('express');

const { authUser } = require('../middlewares/userMiddleware');
const router = express.Router();

//Required Controllers 
const {getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook
} = require("../controllers/bookController");



//Get enitre record
router.get("/", getBooks);

//Get single record
router.get("/:id", getBook);

//Create Record
router.post("/",authUser, createBook);

//Update Record
router.put("/:id",authUser, updateBook);


//Delete Record
router.delete("/:id",authUser, deleteBook);



module.exports = router;

