import { useEffect } from "react";
import { useState } from "react";
import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";
//import { useNavigate } from "react-route
function Users(){
    const navigate = useNavigate();
    const [users,setUsers]=useState([]);
   async function Getusers(){
         const response =  await fetch("http://localhost:5000/fetchAll")
         const res = await response.json();
         if(res.mes && res.mes =="success"){
            setUsers(res.res);
            
         }

    }
    useEffect(()=>{
          Getusers();
    },[])
    function Edit(id){
      //console.log(id);
      navigate(`/add/${id}`);
    }
    function deleteUser(id){
        console.log(id)
    }
  return(
    <div>
        <Card>
            <Card.Header>
                <h2>User Details</h2>
            </Card.Header>
            <Card.Body>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Sno</th>
                            <th>Name</th>
                            <th>LastName</th>
                            <th>Phone</th>
                            <th>Gender</th>
                            <th>Email</th> 
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users?.map((val,ind)=>{
                           return(<tr>
                            <td>{ind+1}</td>
                            <td>{val.userName}</td>
                            <td>{val.userLastName}</td>
                            <td>{val.userPhone}</td>
                            <td>{val.userGender}</td>
                            <td>{val.userEmail}</td>
                            <td><button className="btn btn-success" onClick={()=> Edit(val._id)}>Edit</button>
                                <button className="btn btn-success" onClick={()=> deleteUser(val._id)}>Delete</button>
                            </td>
                           </tr>)
                        })}
                    </tbody>
                </table>
            </Card.Body>
        </Card>
    </div>
  )
}
export default Users;