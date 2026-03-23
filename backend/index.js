import express from 'express';
import { PORT,MONGODB_URL } from './config.js';
import mongoose from 'mongoose';
import contactRoute from './Routes/contactRoutes.js';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

app.get('/',(request,response)=>{
    console.log('Hello from backend');
    return response.status(234).send('Hello from backend');
});

app.use('/books', contactRoute);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})

mongoose.connect(MONGODB_URL).then(()=>{
    console.log('Connected to MongoDB');
}).catch((error)=>{
    console.log('Error connecting to MongoDB:', error.message);
}); 