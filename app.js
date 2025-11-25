const express=require('express');
const bookRoutes=require("./src/routes/bookRoutes");
const app=express();
const PORT=3000;

app.use(express.json());

app.use("/api/books",bookRoutes);

app.use((req,res)=>{
    res.status(404).json({error : "Routes not found"});
})

app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`);
})