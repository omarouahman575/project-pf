import { Link } from "react-router-dom";
import './Navbar.css'
import { useEffect, useState } from "react";
import { PiAddressBookFill } from "react-icons/pi";
import { TiShoppingCart } from "react-icons/ti";
import { IoIosLogOut } from "react-icons/io";
import { CgProfile } from "react-icons/cg";



import Order from "../pages/Orders";

export default function Navbar() {
    const [user, setUser] = useState(null);
    
    useEffect(() => {
        const loginuser = localStorage.getItem("user");
        if (loginuser) setUser(JSON.parse(loginuser));
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        window.location.href = "/login";
    };

    return (
        <nav className="navbar">
            
            <Link to="/" className="navbar-brand">Electroxze Store</Link>

            
            <div className="navbar-center">
                <Link to="/" className="navbar-link">Home</Link>
                <Link to="/category" className="navbar-link">Catégories</Link>
                <Link to="/about" className="navbar-link">About Us</Link>
                <Link to="/products" className="navbar-link">Products</Link>
                <Link to="/cart" className="navbar-link"><TiShoppingCart /></Link>


            </div>

            
            <div className="navbar-right">
                {user ? (
                    <>
                        <Link to="/updateuser" className="navbar-avatar">
                            <CgProfile />

                        </Link>
                        <span className="navbar-username">{user.name}</span>
                        <button onClick={handleLogout} className="navbar-logout"><IoIosLogOut /></button>
                        <Link to="/order" className="navbar-link"   >commande</Link>
                        {user && user.role === 'admin' && (
                           <Link to="/admin/orders" className="navbar-link">⚙️ Admin</Link>
                        )}
                    </>
                ) : (
                    <>
                        <Link to="/register"><button className="navbar-btn">S'inscrire</button></Link>
                        <Link to="/login"><button className="navbar-btn navbar-btn-outline">Login</button></Link>
                        
                    </>
                )}
            </div>
        </nav>
    );
}