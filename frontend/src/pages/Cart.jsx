import { useState } from "react";
import axios from "axios";
import "../style/cart.css";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'http://127.0.0.1:8000';

export default function Cart() {
    const [carts, setCarts] = useState(
        JSON.parse(localStorage.getItem("cart")) || []
    );
    const [showForm, setShowForm] = useState(false);
    const [address, setAddress] = useState("");

    const total = carts.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tva = total * 0.20;
    const totalTTC = total + tva;

    const removeItem = (productId) => {
        const updated = carts.filter((item) => item.product_id !== productId);
        localStorage.setItem("cart", JSON.stringify(updated));
        setCarts(updated);
    }

    const handleCommander = (e) => {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem("user"));
        console.log('user:', user);        
        console.log('total:', total);      
        console.log('carts:', carts); 
        if (!user) {
            window.location.href = '/login';
            return;
        }

        // ← designation automatique men les produits f cart
        const designation = carts.map(item => `${item.title} (x${item.quantity})`).join(', ');

        axios.post('/orders', {
            user_id:     user.id,
            designation: designation,
            address:     address,
            quantity:    carts.reduce((acc, item) => acc + item.quantity, 0),
            montant:     total,
        })
        .then(() => {
            alert('Commande passée avec succès ✅');
            localStorage.removeItem("cart");
            setCarts([]);
            setShowForm(false);
        })
        .catch((err) => console.log(err.response?.data));
    }

    return (
        <div className="cart-wrapper">
            <h2 className="cart-title">Mon Panier</h2>

            {carts.length === 0 ? (
                <p className="cart-empty">Votre panier est vide.</p>
            ) : (
                <>
                    {/* ── Liste articles ── */}
                    <div className="cart-list">
                        {carts.map((item) => (
                            <div key={item.product_id} className="cart-item">
                                <div className="cart-item-image">
                                    {item.image ? (
                                        <img
                                            src={`http://127.0.0.1:8000/storage/${item.image}`}
                                            alt={item.title}
                                        />
                                    ) : (
                                        <span>📦</span>
                                    )}
                                </div>
                                <div className="cart-item-info">
                                    <h3>{item.title}</h3>
                                    <p>Quantité: {item.quantity}</p>
                                </div>
                                <span className="cart-item-price">
                                    {item.price * item.quantity} DH
                                </span>
                                <button
                                    onClick={() => removeItem(item.product_id)}
                                    className="cart-item-remove"
                                >
                                    Supprimer
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* ── Total ── */}
                    <div className="cart-footer">
                        <div>
                            <p style={{ fontSize: '13px', color: '#888' }}>HT: {total.toFixed(2)} DH</p>
                            <p style={{ fontSize: '13px', color: '#888' }}>TVA (20%): {tva.toFixed(2)} DH</p>
                            <span className="cart-total">TTC: {totalTTC.toFixed(2)} DH</span>
                        </div>
                        <button
                            className="cart-order-btn"
                            onClick={() => setShowForm(!showForm)}
                        >
                            Commander
                        </button>
                    </div>

                    {/* ── Form commande ── */}
                    {showForm && (
                        <form onSubmit={handleCommander} className="order-form">
                            <h3>Informations de livraison</h3>

                            <div className="order-form-group">
                                <label>Adresse de livraison</label>
                                <input
                                    type="text"
                                    placeholder="Ex: 12 Rue Hassan II, Casablanca"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    required
                                />
                            </div>

                            <button type="submit" className="cart-order-btn">
                                Confirmer la commande
                            </button>
                        </form>
                    )}
                </>
            )}
        </div>
    );
}