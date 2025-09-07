import React from 'react'
import Spinner from 'react-bootstrap/Spinner';
export default function Bai6() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center mt-3">
      <Spinner animation="border" variant="primary" className='mb-2' />
      <Spinner animation="border" variant="secondary" className='mb-2'/>
      <Spinner animation="border" variant="success" />
    </div>
  )
}
