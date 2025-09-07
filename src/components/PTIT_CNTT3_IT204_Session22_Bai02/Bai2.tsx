import React from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
export default function Bai2() {
  return (
    <div>
        <InputGroup size="lg" style={{width: "500px", marginLeft: "400px"}}>
            <Form.Control
            aria-label="Large"
            aria-describedby="inputGroup-sizing-sm"
            placeholder='Input cỡ lớn'
            />
        </InputGroup>
        <br />
        <InputGroup style={{width: "500px", marginLeft: "400px"}}>
            <Form.Control
            aria-label="Default"
            aria-describedby="inputGroup-sizing-default"
            placeholder='Input cỡ trung bình'
            />
        </InputGroup>
        <br />
      <InputGroup size="sm" style={{width: "500px", marginLeft: "400px"}}>
        <Form.Control
          aria-label="Small"
          aria-describedby="inputGroup-sizing-sm"
          placeholder='Input cỡ nhỏ'
        />
      </InputGroup>
      <br />
    </div>
  )
}
