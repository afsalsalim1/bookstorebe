const mongoose = require('mongoose')

mongoose.connect(process.env.connectionString).then((res)=>{
    console.log('connect to mongoDB')
}).catch((err)=>{
    console.log(err)
})


