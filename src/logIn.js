import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from "react-router-dom"

export default function LogIn() {
    const navigate = useNavigate();

    let page1 = ()=>{
        navigate("/todo")
    }
    return (
        <div>
            <form >
                <div className="container">
                    <div className="row">
                        <div className="col-12 mt-4">
                            <h1>Log In Page</h1>
                            <input class="form-control" placeholder="email" style={{width:"15rem", marginLeft:"34rem"}} required></input><br></br>
                            <input class="form-control" placeholder="username" style={{width:"15rem", marginLeft:"34rem"}} required></input><br></br>
                            <input class="form-control" placeholder="password" style={{width:"15rem", marginLeft:"34rem"}} required></input><br></br>
                            <button type="button" class="btn btn-primary" onClick={page1}>Submit</button>
                        </div>
                    </div>

                </div>
            </form>
        </div>
    )
}