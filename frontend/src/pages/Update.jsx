import { useState, useEffect } from "react";  
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { IoAddCircle } from "react-icons/io5";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'http://127.0.0.1:8000';

export default function Update() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userStored = JSON.parse(localStorage.getItem("user"));
        if (userStored) {
            setName(userStored.name);
            setEmail(userStored.email);
            setPreview(
                userStored.image 
                ? `http://127.0.0.1:8000/storage/${userStored.image}` 
                : "/default_user_image.jpg" 
            );
        }
    }, []);

    const handlUpadte = (e) => {
        e.preventDefault(); 
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) return;
        
        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        if (image) formData.append("image", image); 
        formData.append("_method", "PUT"); 

        axios.post(`/user/update/${user.id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" }
        })
        .then((res) => {
            localStorage.setItem("user", JSON.stringify(res.data.user));
            navigate("/"); 
            window.location.reload(); 
        })
        .catch((err) => console.log(err));
    }

    const handleImage = (e) => {
        const file = e.target.files[0];
        setImage(file);
        setPreview(URL.createObjectURL(file));
    }

    return (
        <div className="container mt-5">
            <form onSubmit={handlUpadte} className="col-md-6 offset-md-3 shadow p-4 rounded bg-white">
                <h2 className="mb-4 text-center">Modifier le profil</h2>

                {/* ← tswira wa7da + icon + */}
                <div className="mb-3 text-center">
                    <input 
                        type="file" 
                        id="imageInput"
                        style={{ display: 'none' }}
                        onChange={handleImage}
                    />
                    <div style={{ position: 'relative', display: 'inline-block' }}>
                        <img 
                            src={preview} 
                            alt="avatar"
                            style={{
                                width: '100px',
                                height: '100px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                border: '3px solid #1a1a2e',
                            }}
                        />
                        <IoAddCircle 
                            onClick={() => document.getElementById('imageInput').click()}
                            style={{ 
                                position: 'absolute',
                                bottom: '0',
                                right: '0',
                                fontSize: '28px', 
                                cursor: 'pointer', 
                                color: '#1a1a2e',
                                backgroundColor: 'white',
                                borderRadius: '50%'
                            }}
                        />
                    </div>
                </div>

                <div className="mb-3">
                    <label className="form-label">Nom complet</label>
                    <input 
                        type="text"
                        className="form-control" 
                        onChange={(e) => setName(e.target.value)}  
                        value={name} 
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input 
                        type="email" 
                        className="form-control" 
                        onChange={(e) => setEmail(e.target.value)}  
                        value={email} 
                    />
                </div>

                <button type="submit" className="btn btn-warning w-100 text-white fw-bold">
                   Mettre à jour
                </button>
            </form>
        </div>
    )
}