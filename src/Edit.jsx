import React, { useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { updateAPI } from './sevices/allAPI';

function Edit({display}) {
  
  const [formData, setFormData] = useState({Name:"",Email:"",Course:"",Batch:"", Grade:"",Date:""});
  const [edit,setedit]=useState([])
  console.log(formData);
  
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  useEffect(() => {
    if(display){
      setFormData({ Name: display.Name , Email: display.Email, Course: display.Course,Batch: display.Batch ,Grade: display.Grade, DateofAdmission: display.Date })

    }
  }, [edit])
  
const handleupadate=async()=>{
           
        try{
          const result=await updateAPI(display._id,formData)
          console.log("put",result);
          if(result?.status==200){
             setedit(result.data)
            alert("Successfulyy update")
            handleClose()


          }
          
        }
        catch(err){
          console.log(err);
          
        }
      }
  return (
    <>
     <Button variant="primary" onClick={handleShow}>
       <i class="fa-solid fa-pen-to-square"></i>
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Update employeedetails</Modal.Title>
        </Modal.Header>
        <Modal.Body><Form>
              <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridEmail">
                  <Form.Label>Name</Form.Label>
                  <Form.Control value={formData.Name} onChange={(e)=>setFormData({...formData,Name:e.target.value})} type="text" placeholder="Enter email" />
                </Form.Group>
        
                <Form.Group as={Col} controlId="formGridPassword">
                  <Form.Label>Email</Form.Label>
                  <Form.Control value={formData.Email} onChange={(e)=>setFormData({...formData,Email:e.target.value})} type="email" placeholder="Password" />
                </Form.Group>
              </Row>
        
              <Form.Group className="mb-3" controlId="formGridAddress1">
                <Form.Label>Course</Form.Label>
                <Form.Control value={formData.Course} onChange={(e)=>setFormData({...formData,Course:e.target.value})} type='text' placeholder="Course" />
              </Form.Group>
        
              <Form.Group className="mb-3" controlId="formGridAddress2">
                <Form.Label>Batch</Form.Label>
                <Form.Control value={formData.Batch} onChange={(e)=>setFormData({...formData,Batch:e.target.value})} type='text' placeholder="department" />
              </Form.Group>
        
              <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridCity">
                  <Form.Label>Grade</Form.Label>
                  <Form.Control value={formData.Grade} onChange={(e)=>setFormData({...formData,Grade:e.target.value})} type='text' placeholder='grade' />
                </Form.Group>
        
                <Form.Group as={Col} controlId="formGridState">
                  <Form.Label>DateofAdmission</Form.Label>
                <Form.Control value={formData.Date} onChange={(e)=>setFormData({...formData,Date:e.target.value})} type='date' placeholder='dateogjoinung' />
        
                </Form.Group>
        
               
              </Row>
        
             
              
            </Form></Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button  variant="primary" onClick={handleupadate}>
           Update
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Edit