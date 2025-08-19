const Book = require('../models/bookModel');

// Get all Boooks Record

const getBooks = async(req , res) =>{
    try {
        const bookData = await Book.find();
        res.status(200).json(bookData);
    }
    catch (err){
        res.status(400).json({
            error: err.message
        })
    }
};

// Get Single Book Record 

const getBook = async (req, res) =>{
    const id = req.params.id;

    try {
        const bookData = await Book.findOne({_id:id});
        if (!bookData){
            return res.status(404).json({error: "Book not found"});
        }
        res.status(200).json(bookData);
    }
    catch(err){
        res.status(400).json({error: err.message});
    }
};

// Create new Book Record 
const createBook = async (req, res) =>{
    const {title, author , genre, price, inStock} = req.body ;
     
    try{
        const newBook = new Book ({title, author , genre, price, inStock});
        const book = await newBook.save();
         res.status(201).json(book);
    }catch (err) {
    res.status(401).json({ error: err.message });
  }
};

// Update Book Record 

const updateBook = async(req,res) =>{
    const id = req.params.id;

    try{
        const bookData = await Book.findOneAndUpdate(
            {_id:id}, req.body, {new: true}
        );
        if (!bookData){
            return res.status(404).json({error: "Book not found"});
        }
        res.status(200).json(bookData);
    }
    catch(err){
        res.status(401).json({error: err.message});
    }
}

// delete Book Record 

const deleteBook = async (req,res) =>{
    const id = req.params.id;

    try{
        const bookData = await Book.findOneAndDelete({_id:id});
                if (!bookData){
            return res.status(404).json({error: "Book not found"});
        }
        res.status(204);
    }
    catch(err){
        res.status(401).json({error: err.message});
    }
};


module.exports ={
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook
}
