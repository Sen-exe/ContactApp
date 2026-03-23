import React from 'react'
import ContactSingleCard from './ContactSingleCard';

const ContactCard = ({books, refreshBooks, handleSuccess  }) => {
  return (
    <div className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' aria-label="Contact Card">
        {books.map((item)=>(
          <ContactSingleCard key={item._id} book={item} refreshBooks={refreshBooks} handleSuccess={handleSuccess}/>
        ))}
            
    </div>
  )
}

export default ContactCard;