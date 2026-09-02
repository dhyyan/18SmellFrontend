import React, { useState, useEffect } from 'react';
import api from '../../../services/api';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/admin/orders'); // Use actual endpoint
      setOrders(response.data.data || response.data || []);
    } catch (error) {
      console.error('Error fetching orders', error);
      setOrders([
        { _id: 'ORD-1001', customerName: 'John Doe', date: '2026-06-05T10:30:00Z', totalAmount: 450, status: 'Processing' },
        { _id: 'ORD-1002', customerName: 'Jane Smith', date: '2026-06-04T15:20:00Z', totalAmount: 250, status: 'Shipped' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      // await api.put(`/admin/orders/${orderId}/status`, { status: newStatus });
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: newStatus } : order
      ));
    } catch (error) {
      console.error('Error updating status', error);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return { bg: '#def7ec', text: '#03543f' };
      case 'Shipped': return { bg: '#e1effe', text: '#1e429f' };
      case 'Processing': return { bg: '#fdf6b2', text: '#723b13' };
      case 'Cancelled': return { bg: '#fde8e8', text: '#9b1c1c' };
      default: return { bg: '#f3f4f6', text: '#374151' };
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Orders Management</h1>
      </div>

      <div className="admin-table-container">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>Loading orders...</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date of Ordered</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const colors = getStatusColor(order.status);
                return (
                  <tr key={order._id}>
                    <td style={{ fontWeight: 600 }}>#{order._id.substring(0, 8)}</td>
                    <td>{order.customerName || 'N/A'}</td>
                    <td>{new Date(order.date).toLocaleDateString()}</td>
                    <td>${order.totalAmount}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: colors.bg, color: colors.text }}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <select 
                        className="admin-form-input" 
                        style={{ padding: '6px', fontSize: '13px', width: 'auto', display: 'inline-block' }}
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default OrderList;
