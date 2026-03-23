/* eslint-disable no-unused-vars */
import React,{useState, useEffect} from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import Spinner from '../components/Spinner'

const ShowDetails = () => {

  const [contact, setContact] = useState({})
  const [loading, setLoading] = useState(false)
  const { id } = useParams()
  
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    axios.get(`http://localhost:5000/books/${id}`)
    .then((response)=>{
      setContact(response.data)
      setLoading(false)
    })
    .catch((error)=>{
      console.error(error)
      setLoading(false)
    })
  }, [])

  return (
    <div className='m-5'>
      <div className="flex justify-start gap-x-10 items-center mb-4">
      <BackButton/>

      <h2 className=" my-2 text-2xl font-bold"> Contact Information</h2>
      </div>
      
      
      {
        
        <div className="flex flex-col  rounded-xl w-full justify-center">

          <div className="border border-black rounded-xl m-10 p-10">
            

                  <div className="flex justify-between text-gray-500">
                    <h1>First Name</h1>
                    <h1>Email Address</h1>
                    <h1>Contact Number</h1>
                   
                  </div>

                  <div className="flex justify-between p-2 text-xl font-semibold">
                    <span>{contact.name}</span>
                    <span>{contact.email}</span>
                    <span>{contact.number}</span>
                  </div>
                   
          </div>       
          </div>   
      }
    </div>
  )
}

export default ShowDetails

