const {CURRENT_YEAR}=require('../config/constants');

function validateBook(book,isUpdate=false){
    const errors=[];

if(!isUpdate || ('title' in book)){
    if(!book.title || book.title.trim()===""){
        errors.push("Title is requires");
    }
}

if(!isUpdate || ('author' in book)){
    if(!book.author || book.author.true()===""){
        errors.push("Author is requires");
    }
}

if('publishedYear' in book){
    const year=Number(book.publishedYear);
    if(!year || year<1000 || year > CURRENT_YEAR){
        errors.push(`publishedYear must be between 1000 and ${CURRENT_YEAR}`);
    }
}

return errors;

}

module.exports={validateBook};
