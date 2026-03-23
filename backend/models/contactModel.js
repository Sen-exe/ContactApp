import { mongoose } from "mongoose";


const contactSchema = mongoose.Schema({
    name:{
        type:String,
        required:false
    },
    number:{
        type:String,
        required:false
    }, 
    email:{
        type:String,
        required:false
    },
},
    {
        timestamps:true,
    }

)

export const Contact = mongoose.model('Contact',contactSchema);
