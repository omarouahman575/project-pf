import { useEffect, useState } from "react";
import axios from "axios";
import "../style/order.css";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'http://127.0.0.1:8000';

export default function Order() {
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [editOrder, setEditOrder] = useState(null);
    const [newAddress, setNewAddress] = useState("");
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        if (!user) { window.location.href = '/login'; return; }
        fetchOrders();
    }, []);

    const fetchOrders = () => {
        axios.get('/orders', { params: { user_id: user.id } })
            .then((res) => setOrders(res.data.orders))
            .catch((err) => console.log(err.response?.data));
    }

    const cancelOrder = (orderId) => {
        if (!window.confirm("Annuler cette commande?")) return;
        axios.patch(`/orders/${orderId}/status`, { status: 'annulée' })
            .then(() => fetchOrders())
            .catch((err) => console.log(err));
    }

    const deleteOrder = (orderId) => {
        if (!window.confirm("Supprimer cette commande?")) return;
        axios.delete(`/orders/${orderId}`)
            .then(() => fetchOrders())
            .catch((err) => console.log(err));
    }

    const handleEdit = (e) => {
        e.preventDefault();
        axios.patch(`/orders/${editOrder.id}/address`, { address: newAddress })
            .then(() => { setEditOrder(null); fetchOrders(); })
            .catch((err) => console.log(err));
    }

    const statusColor = (status) => {
        switch(status) {
            case 'en attente': return { bg: '#fff3cd', color: '#856404' };
            case 'confirmée':  return { bg: '#d1e7dd', color: '#0a3622' };
            case 'livrée':     return { bg: '#cfe2ff', color: '#084298' };
            case 'annulée':    return { bg: '#f8d7da', color: '#842029' };
            default:           return { bg: '#e2e3e5', color: '#41464b' };
        }
    }

    return (
        <div className="order-wrapper">
            <h2 className="order-title">Mes Commandes</h2>

            {orders.length === 0 ? (
                <p className="order-empty">Aucune commande trouvée.</p>
            ) : (
                <div className="order-list">
                    {orders.map((order) => (
                        <div key={order.id} className="order-card">

                            {/* Info */}
                            <div className="order-info">
                                <h3 className="order-designation">{order.designation}</h3>
                                <p>📍 {order.address}</p>
                                <p>📦 Quantité: {order.quantity}</p>
                                <p>📅 {new Date(order.created_at).toLocaleDateString('fr-FR')}</p>
                            </div>

                            {/* Prix */}
                            <div className="order-prix">
                                <p>HT: <span>{order.total_ht} DH</span></p>
                                <p>TVA (20%): <span>{order.tva} DH</span></p>
                                <p className="order-ttc">TTC: {order.total_ttc} DH</p>
                            </div>

                            {/* Status + Actions */}
                            <div className="order-status-section">
                                <span className="order-badge" style={{
                                    backgroundColor: statusColor(order.status).bg,
                                    color: statusColor(order.status).color
                                }}>
                                    {order.status}
                                </span>

                                <div className="order-actions">
                                    <button onClick={() => setSelectedOrder(order)} className="order-btn-detail">
                                        👁️ Détails
                                    </button>

                                    {order.status === 'en attente' && (
                                        <button onClick={() => { setEditOrder(order); setNewAddress(order.address); }} className="order-btn-edit">
                                            ✏️ Modifier
                                        </button>
                                    )}

                                    {order.status === 'en attente' && (
                                        <button onClick={() => cancelOrder(order.id)} className="order-cancel-btn">
                                            ❌ Annuler
                                        </button>
                                    )}

                                    {order.status === 'annulée' && (
                                        <button onClick={() => deleteOrder(order.id)} className="order-btn-delete">
                                            🗑️ Supprimer
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal Détails */}
            {selectedOrder && (
                <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <h3>Détails de la commande</h3>
                        <p><strong>Désignation:</strong> {selectedOrder.designation}</p>
                        <p><strong>Adresse:</strong> {selectedOrder.address}</p>
                        <p><strong>Quantité:</strong> {selectedOrder.quantity}</p>
                        <p><strong>Montant:</strong> {selectedOrder.montant} DH</p>
                        <p><strong>Total HT:</strong> {selectedOrder.total_ht} DH</p>
                        <p><strong>TVA (20%):</strong> {selectedOrder.tva} DH</p>
                        <p><strong>Total TTC:</strong> {selectedOrder.total_ttc} DH</p>
                        <p><strong>Statut:</strong> {selectedOrder.status}</p>
                        <p><strong>Date:</strong> {new Date(selectedOrder.created_at).toLocaleDateString('fr-FR')}</p>
                        <button onClick={() => setSelectedOrder(null)} className="modal-close-btn">Fermer</button>
                    </div>
                </div>
            )}

            {/* Modal Modifier */}
            {editOrder && (
                <div className="modal-overlay" onClick={() => setEditOrder(null)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <h3>Modifier l'adresse</h3>
                        <form onSubmit={handleEdit}>
                            <div className="order-form-group">
                                <label>Nouvelle adresse</label>
                                <input
                                    type="text"
                                    value={newAddress}
                                    onChange={(e) => setNewAddress(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="cart-order-btn">Enregistrer</button>
                        </form>
                        <button onClick={() => setEditOrder(null)} className="modal-close-btn">Fermer</button>
                    </div>
                </div>
            )}
        </div>
    );
}