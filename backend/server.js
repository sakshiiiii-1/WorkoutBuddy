require('dotenv').config();

const express=require('express');
const mongoose= require('mongoose');

const workoutRoutes=require('./routes/workouts')
const userRoutes=require('./routes/user')
 



//express app which is stored in app variable
const app=express()

//middleware

app.use(express.json())


app.use((req,res,next) => {
    console.log(req.path,req.method)
    next()
})

//routes
app.use('/api/workouts',workoutRoutes)
app.use('/api/user',userRoutes)

//connect to db
mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    //listen  for requests only after db connection is successful
    app.listen(process.env.PORT,()=>{
        console.log('connected to db and listening on port', process.env.PORT);
    })

})
.catch((error)=>{
    console.log(error);
})







