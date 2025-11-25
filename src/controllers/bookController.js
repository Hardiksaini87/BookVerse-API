const bookService=require('../services/bookServices.js');

exports.getAll=async(req,res)=>{
    const books=await bookService.getAllBooks(req.query);
    res.json(books);
};

exports.getOne=async(req,res)=>{
    const book=await bookService.getBookById(Number(req.params.id));

    if(!book)
        return res.status(404).json({error:"Book not found"});
    res.json(book);
};

exports.create=async (req,res)=>{
    const result=await bookService.createBook(req.body);

    if(result.errors){
        return res.status(400).json({errors:result.errors});
    }
        res.status(201).json(result);
    };

    exports.update=async(req,res)=>{
        const result=await bookService.updateBook(Number(req.params.id),req.body);

        if(!result) return res.status(404).json({error:"Book not found"});
        if(result.errors) return res.status(400).json({errors:result.errors});

        res.json(result);
    };

    exports.remove=async(req,res)=>{
        const result=await bookService.deleteBook(Number(req.params.id));

        if(!result) return res.status(404).json({error:"Book not found"});

        res.json({message:"Book Deleted",book:result});
    };
