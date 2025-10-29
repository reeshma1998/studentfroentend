import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { addAPI } from './sevices/allAPI';
import { useEffect } from 'react';

function Add() {
  const [details,setdetails]=useState({Name:"",Email:"",Course:"",Batch:"", Grade:"",Date:""})
  console.log(details);
  
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  useEffect(() => {
  }, [details])
  
  const handleupload=async()=>{
     const {Name,Email,Course,Batch,Grade,Date}=details
     console.log(Name,Email,Course,Batch, Grade,Date);
   if(Name&&Email&&Course&&Batch&&Grade){
      try{
      const result=await addAPI(details)
      console.log("add",result);
      if(result.status==200){
        setdetails(result.data)
        handleClose()

        alert("successfully added")
      }
      

     }
     catch(err){
      console.log(err);
      
     }

   }
   else{
    <div>No data</div>
   }
     

  }
  return (
    <div className='container'>
         <Button variant="primary" onClick={handleShow} >
        Add
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Form>
      <Row className="mb-3">
        <Form.Group as={Col} controlId="formGridEmail">
          <Form.Label>Name</Form.Label>
          <Form.Control onChange={(e)=>setdetails({...details,Name:e.target.value})}  type="text" placeholder="name" />
        </Form.Group>

        <Form.Group as={Col} controlId="formGridPassword">
          <Form.Label>Email</Form.Label>
          <Form.Control onChange={(e)=>setdetails({...details,Email:e.target.value})} type="email" placeholder="email" />
        </Form.Group>
      </Row>

      <Form.Group className="mb-3" controlId="formGridAddress1">
        <Form.Label>Course</Form.Label>
        <Form.Control  onChange={(e)=>setdetails({...details,Course:e.target.value})} type='text' placeholder="course" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formGridAddress2">
        <Form.Label>Batch</Form.Label>
        <Form.Control onChange={(e)=>setdetails({...details,Batch:e.target.value})} type='text' placeholder="Batch" />
      </Form.Group>

      <Row className="mb-3">
        <Form.Group as={Col} controlId="formGridCity">
          <Form.Label>Grade</Form.Label>
          <Form.Control  onChange={(e)=>setdetails({...details,Grade:e.target.value})} type='text' placeholder='grade' />
        </Form.Group>

       <Form.Group as={Col} controlId="formGridState">
          <Form.Label>DateOfAdmission</Form.Label>
<Form.Control onChange={(e)=>setdetails({...details,Date:e.target.value})} type='date' />
        </Form.Group>


       
      </Row>

     
      
    </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleupload}>
           Save details
          </Button>
        </Modal.Footer>
      </Modal>

    </div>
  )
}

export default Add