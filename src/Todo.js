// src/MyComponent.js
import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { v4 as uuidv4 } from "uuid";



function Todo() {

    let [list,setList] = useState([{task:"",id:uuidv4()}]);
    let [newTask,setNewtask] = useState("");

    let update = (event)=>{
        setNewtask(event.target.value);
        // console.log(event.target.value);
    }

    let add = ()=>{
        setList([...list,{task:newTask,id:uuidv4()}]);
        console.log(list);
        setNewtask("");
    }

    let Delete = (id)=>{
       let list1 = list.filter((ele)=>(ele.id!==id));
       setList(list1);
    }
  return (
    <div>
      <h2>Todo List</h2>
      Add Task : <input className="form-control" placeholder="add task" style={{width:"10rem",marginLeft:"43rem"}} onChange={update} value={newTask}></input>
      <button  class="btn btn-success mt-3" onClick={add}>Add</button>
       <div className="container">
        <div className="row">
           <div className="col-6">
               {list.map((el)=>(
                 <li>{el.task} <button onClick={()=>Delete(el.id)}>Delete</button></li>
               ))}
           </div>
        </div>

       </div>
    </div>
  );
}

export default Todo;
