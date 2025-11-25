const path=require('path');

module.exports={
    DATA_FILE:path.join(__dirname,'../../books.json'),
    CURRENT_YEAR : new Date().getFullYear()
};