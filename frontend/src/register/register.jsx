import axios from "axios";
import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


axios.defaults.withCredentials = true
axios.defaults.baseURL = 'http://127.0.0.1:8000'

export default function Register(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const handlsubmit = (e)=>{
        e.preventDefault()

        axios.post("/user/store",{name,email,password})
            .then((res)=>{
                localStorage.setItem("user", JSON.stringify(res.data.user));
                window.location.href = '/'; 

            }
                )
            .catch((err)=>console.log(err))
    }

    return(
        <div className="container mt-5">
          <form onSubmit={handlsubmit} className="col-md-6 offset-md-3 shadow p-4 rounded">
            <div className="mb-3">
                <label className="form-label">Name</label>
                <input className="form-control" onChange={(e)=>setName(e.target.value)}  value={name} />
            </div>
            
            <div className="mb-3">
                <label className="form-label">Email</label>
                <input className="form-control" type="email" onChange={(e)=>setEmail(e.target.value)}  value={email} />
            </div>
            
            <div className="mb-3">
                <label className="form-label">Password</label>
                <input className="form-control" type="password" onChange={(e)=>setPassword(e.target.value)}  value={password} />
            </div>

            <button type="submit" className="btn btn-primary w-100">Sinscrire</button>
          </form>
        </div>
    )
}