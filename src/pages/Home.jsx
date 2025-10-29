import React, { useState } from 'react'
import Table from 'react-bootstrap/Table';
import Add from '../Add';
import Edit from '../Edit';
import { Button } from 'react-bootstrap';
import { deleteAPI, getAPI } from '../sevices/allAPI';
import { useEffect } from 'react';

function Home({display}) {
          const [getstudent,setgetstudent]=useState([])
            const [searchKey,setSearchKey]=useState("")

useEffect(() => {
  getallstudent()
}, [getstudent])


          const getallstudent=async()=>{
        try{
          const result=await getAPI(searchKey)
          console.log("get",result);
          if(result?.status==200){
            setgetstudent(result.data)
          }
          
        }
        catch(err){
          console.log(err);
          
        }
      }
      const deletestudent=async(id)=>{
        try{
          const result=await deleteAPI(id)
          console.log(result);
          
        }
        catch(err){
          console.log(err);
          
        }
      }

  return (
    <>
    <div className='container'>
        <h2 style={{textAlign:'center', color:'blue' ,fontWeight:'bold'}} className='mt-5'>Student Details</h2>
        <div style={{textAlign:'center'}} className='mt-5'>
         <input onChange={(e)=>setSearchKey(e.target.value)} style={{width:'350px',}} type="text" placeholder='Search name/course/batch' />

        </div>
        <div style={{marginTop:'100px'}}>
         <Add/> 
        </div>
        <Table responsive="md" className=''>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Batch</th>
            <th>Grade</th>
            <th>DateOfAdmission</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {
            getstudent?.length>0?
           getstudent.map((item,index)=>(
             <tr  >
                <td>{index + 1}</td> 
            <td>{item?.Name}</td>
            <td>{item?.Email}</td>
            <td>{item?.Course}</td>
            <td>{item?.Batch}</td>
            <td>{item?.Grade}</td>
            <td>{item.Date}</td>
            <td>
                <div className="d-flex justify-content-center gap-2 flex-wrap">
                  <Edit display={item}/>
                  <Button onClick={()=>deletestudent(item._id)} style={{backgroundColor:'white'}}><i class="fa-solid fa-trash " style={{color:'red'}}></i> </Button>
                </div>
            </td>
          </tr>
            ))
            :
            <div>no data</div>
          }
          
          
        </tbody>
      </Table>

    </div>
    </>
  )
}

export default Home