const mongoose = require('mongoose')

function connetDB() {
    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log('Conected to db');
        
    })
    .catch((err)=>{
        console.error('error in connecting DB');
        
    });
} 

module.exports=connetDB