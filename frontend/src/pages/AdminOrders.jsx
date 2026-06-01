import { useEffect, useState } from "react";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'http://127.0.0.1:8000';

export default function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        // ← ila machi admin redirect
        if (!user || user.role !== 'admin') {
            window.location.href = '/';
            return;
        }
        fetchOrders();
    }, []);

    const fetchOrders = () => {
        axios.get('/admin/orders')
            .then((res) => setOrders(res.data.orders))
            .catch((err) => console.log(err));
    }

    const changeStatus = (orderId, status) => {
        axios.patch(`/orders/${orderId}/status`, { status })
            .then(() => fetchOrders())
            .catch((err) => console.log(err));
    }

    const statusColor = (status) => {
        switch(status) {
            case 'en attente': return '#f39c12';
            case 'confirmée':  return '#2ecc71';
            case 'livrée':     return '#3498db';
            case 'annulée':    return '#e74c3c';
            default:           return '#888';
        }
    }

    return (
        <div style={{ padding: '40px 60px', minHeight: 'calc(100vh - 60px - 61px)' }}>
            <h2 style={{
                fontSize: '20px',
                fontWeight: '600',
                marginBottom: '24px',
                borderLeft: '4px solid #e94560',
                paddingLeft: '12px'
            }}>
                Gestion des Commandes
            </h2>

            <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <thead style={{ backgroundColor: '#1a1a2e', color: 'white' }}>
                    <tr>
                        <th style={th}>ID</th>
                        <th style={th}>Client</th>
                        <th style={th}>Désignation</th>
                        <th style={th}>Adresse</th>
                        <th style={th}>TTC</th>
                        <th style={th}>Date</th>
                        <th style={th}>Statut</th>
                        <th style={th}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                            <td style={td}>#{order.id}</td>
                            <td style={td}>{order.user?.name || 'N/A'}</td>
                            <td style={td}>{order.designation}</td>
                            <td style={td}>{order.address}</td>
                            <td style={td}><strong style={{ color: '#e94560' }}>{order.total_ttc} DH</strong></td>
                            <td style={td}>{new Date(order.created_at).toLocaleDateString('fr-FR')}</td>
                            <td style={td}>
                                <span style={{
                                    backgroundColor: statusColor(order.status),
                                    color: 'white',
                                    padding: '4px 10px',
                                    borderRadius: '20px',
                                    fontSize: '12px'
                                }}>
                                    {order.status}
                                </span>
                            </td>
                            <td style={td}>
                                <select
                                    value={order.status}
                                    onChange={(e) => changeStatus(order.id, e.target.value)}
                                    style={{
                                        padding: '6px 10px',
                                        borderRadius: '6px',
                                        border: '1px solid #ddd',
                                        fontSize: '13px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <option value="en attente">En attente</option>
                                    <option value="confirmée">Confirmée</option>
                                    <option value="livrée">Livrée</option>
                                    <option value="annulée">Annulée</option>
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

const th = { padding: '14px 16px', textAlign: 'left', fontSize: '13px' };
const td = { padding: '12px 16px', fontSize: '13px', color: '#555' };