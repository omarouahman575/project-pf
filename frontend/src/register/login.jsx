import { useState } from "react"
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';


axios.defaults.withCredentials = true
axios.defaults.baseURL = 'http://127.0.0.1:8000'

export default function Login(){

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const handlsubmit = (e)=>{
        e.preventDefault()

        
        axios.post("/login/login",{email,password})
            .then((res) => {
              localStorage.setItem("user", JSON.stringify(res.data.user));
              window.location.href = "/";
            })
            .catch((err)=>console.log(err))
    }

    return(
      <div style={{ minHeight: 'calc(100vh - 60px - 61px)' }}>

        <div className="container mt-5">
          <form onSubmit={handlsubmit} className="col-md-6 offset-md-3 shadow p-4 rounded bg-light">
            <h2 className="text-center mb-4">Connexion</h2>
            
            <div className="mb-3">
                <label className="form-label">Email</label>
                <input 
                    type="email" 
                    className="form-control" 
                    onChange={(e)=>setEmail(e.target.value)}  
                    value={email} 
                    placeholder="email"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Mot de passe</label>
                <input 
                    type="password" 
                    className="form-control" 
                    onChange={(e)=>setPassword(e.target.value)}  
                    value={password} 
                    placeholder="********"
                />
            </div>

            <button type="submit" className="btn btn-success w-100">Se connecter</button>
          </form>
        </div>
      </div>
    )
}