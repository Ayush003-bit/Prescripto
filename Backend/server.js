
  import express from 'express';
  import cors from 'cors';
  import 'dotenv/config';
  import connectDB from './Config/mongoDB.js';
  import connectCloudinary from './Config/cloudnairy.js';


  import adminRouter from './routes/adminRoutes.js';
import doctorRouter from './routes/doctorsRoutes.js';
import userRouter from './routes/userRoutes.js';

 
  // app config

  


  const app = express();

  const port = process.env.PORT || 4000 
  connectDB();
  connectCloudinary();

  // middlewares

   
   
  


  app.use(express.json());
  app.use(cors());

  
  // create api endpoints

  app.use('/api/admin', adminRouter);
  // localhost:4000/api/admin/add-doctor
  app.use('/api/doctor',doctorRouter);
  app.use('/api/user',userRouter);
  

  app.get('/', (req, res)=> {
        res.send("Api is Working");
  })

  app.listen(port, ()=> {
      console.log("Server Started Successfully", port);
  })



