import express from 'express';
import { Contact } from '../models/contactModel.js';


const router = express.Router();


router.post('/', async (request, response) => {
    try {
        if (
            !request.body.name ||
            !request.body.number ||
            !request.body.email
        ) {
            return response.status(400).send({ message: 'All fields are required' });
        }

        const newContact = {
            name: request.body.name,
            number: request.body.number,
            email: request.body.email,
        };

        const contact = await Contact.create(newContact);
        return response.status(201).send(contact);
        
    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message });
    }
});

// Get all contact
router.get('/', async (request, response) => {
    try {
        const contacts = await Contact.find({});
        return response.status(200).json( {
            count : contacts.length,
            data : contacts
        });
    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message });
    }

});

// Get a contact by ID
router.get('/:id', async (request, response) => {
    try {
        const{id} = request.params;
        const contact = await Contact.findById(id);
        return response.status(200).json(contact);
    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message });
    }
    
});

// Update a contact by ID
router.put('/:id', async (request, response) => {
    try {
        if(
        !request.body.name ||
        !request.body.number ||
        !request.body.email
    ){
        return response.status(400).send({message:'All fields are required'});
    }
    
    const{id} = request.params;
    const result = await Contact.findByIdAndUpdate(id,request.body)
    if(!result){
        return response.status(404).json({message:'Contact not found'});
    }

    return response.status(200).json({message:'Contact updated successfully'});

    } catch (error) {
         console.log(error.message);
        response.status(500).send({ message: error.message });
    }
})

// Delete a contact by ID
router.delete('/:id', async (request, response) => {
    try {
        const{id} = request.params;
        const result = await Contact.findByIdAndDelete(id);
        if(!result){
            return response.status(404).json({message:'Contact not found'});
        }
        return response.status(200).json({message:'Contact deleted successfully'});
    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message });
    }
})


export default router;
