const {readBooks,writeBooks}=require('../utils/fileOperations');
const {validateBook}=require('../utils/validate');

async function getAllBooks(filters){
    let books=await readBooks();

    if(filters.author){
        books=books.filter(b=>b.author.toLowerCase().includes(filters.author.toLowerCase()));
    };

    if(filters.publishedYear){
        books=books.filter(b=>b.publishedYear==Number(filters.publishedYear));
    };

    return books;
}
    async function getBookById(id){
        const books=await readBooks();
        return books.find(b=>b.id===id);
    }

    async function createBook(data){
        const errors=validateBook(data);
        if(errors.length)
            return {errors};

            const books=await readBooks();
            const newId=Math.max(...books.map(b=>b.id),0)+1;

            const newBook={
                id:newId,
                title:data.title,
                author:data.author,
                publishedYear:Number(data.publishedYear)
            };

            books.push(newBook);
            await writeBooks(books);

            return newBook;

    }

async function updateBook(id,data){
    const books=await readBooks();
    const index=books.findIndex(b=>b.id===id);

    if(index===-1) return null;

    const errors= validateBook(data,true);
    if(errors.length ) return {errors};

    const updated={...books[index],...data};
    books[index]=updated;

    await writeBooks(books);
    return updated;
}
    async function deleteBook(id){
        const books=await readBooks();
        const index=books.findIndex(b=>b.id===id)

        if(index===-1)
            return null;

    const removed=books.splice(index,1)[0];
    await writeBooks(books);
    return removed;
}

module.exports={
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};