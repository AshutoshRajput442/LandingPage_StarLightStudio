import React from 'react'
import Button from '@mui/material/Button'
// import { Button } from '@mui/material/Button';

const Contact = () => {


  function hanldeSubmit(e) {
    e.preventDefault();
    alert("Message submit successfully!");
  }
  return (
      <div className="bg-gray-800 text-white py-16 px-4 md:px-7">
        <h2 className="text-4xl font-bold mb-8 text-center">Get in Touch</h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-6 text-center">
          Have questions or feedback? We'd love to hear from you! Reach out to us
          through the form below or connect with us on social media.
        </p>
        <form className="max-w-md mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-gray-700 text-white focus:outline-1  focus:outline-red-600"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded bg-gray-700 text-white focus:outline-1  focus:outline-red-600"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded bg-gray-700 text-white h-32 focus:outline-1  focus:outline-red-600"
          ></textarea>
          <Button variant="contained" className='!bg-red-600 hover:hover:!bg-red-700' fullWidth onClick={hanldeSubmit}>
            Send Message
          </Button>
        </form>
      </div>
    
  )
}

export default Contact

