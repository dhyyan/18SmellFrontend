import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import api from '../../../services/api';

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      // Mock endpoint or use real one
      // const response = await api.get('/admin/invoices'); 
      // setInvoices(response.data.data || []);
      setInvoices([
        { id: 'INV-2026-001', orderId: 'ORD-1001', date: '2026-06-05T11:00:00Z', amount: 450, customer: 'John Doe' },
        { id: 'INV-2026-002', orderId: 'ORD-1002', date: '2026-06-04T16:00:00Z', amount: 250, customer: 'Jane Smith' },
      ]);
    } catch (error) {
      console.error('Error fetching invoices', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Invoices</h1>
      </div>

      <div className="admin-table-container">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>Loading invoices...</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date Generated</th>
                <th>Amount</th>
                <th>Download</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td style={{ fontWeight: 600 }}>{inv.id}</td>
                  <td>#{inv.orderId.substring(0, 8)}</td>
                  <td>{inv.customer}</td>
                  <td>{new Date(inv.date).toLocaleDateString()}</td>
                  <td>${inv.amount}</td>
                  <td>
                    <button className="admin-btn admin-btn-outline" style={{ padding: '6px 12px' }}>
                      <Download size={14} style={{ marginRight: '6px' }} />
                      PDF
                    </button>
                  </td>
                </tr>
              ))}
              {invoices.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>No invoices generated yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default InvoiceList;
