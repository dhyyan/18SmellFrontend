import React, { useState } from 'react';
import Pagination from '../../components/Common/Pagination';

const ProfileOrders = () => {
  // Curated list of mock signature orders
  const mockOrders = [
    {
      id: "18-90214",
      date: "June 03, 2026",
      status: "DISPATCHED",
      items: [
        { name: "N°18 OUD VÉNITIEN", volume: 100, qty: 1, price: 185 },
        { name: "N°04 SUEDE SAFFRON", volume: 50, qty: 1, price: 120 }
      ],
      shippingFee: 0,
      total: 305
    },
    {
      id: "18-87429",
      date: "May 14, 2026",
      status: "DELIVERED",
      items: [
        { name: "N°11 CITRUS CATHEDRAL", volume: 100, qty: 2, price: 160 }
      ],
      shippingFee: 150,
      total: 470
    },
    {
      id: "18-86512",
      date: "April 22, 2026",
      status: "DELIVERED",
      items: [
        { name: "N°09 AMBRE ROYAL", volume: 100, qty: 1, price: 195 }
      ],
      shippingFee: 0,
      total: 195
    },
    {
      id: "18-84210",
      date: "March 10, 2026",
      status: "DELIVERED",
      items: [
        { name: "N°02 JASMIN VELOURS", volume: 50, qty: 1, price: 110 },
        { name: "N°07 NOIR PATCHOULI", volume: 100, qty: 1, price: 175 }
      ],
      shippingFee: 0,
      total: 285
    },
    {
      id: "18-81992",
      date: "February 18, 2026",
      status: "DELIVERED",
      items: [
        { name: "N°14 VETIVER NOBLE", volume: 100, qty: 1, price: 165 }
      ],
      shippingFee: 150,
      total: 315
    },
    {
      id: "18-79541",
      date: "January 05, 2026",
      status: "DELIVERED",
      items: [
        { name: "N°04 SUEDE SAFFRON", volume: 100, qty: 2, price: 180 }
      ],
      shippingFee: 0,
      total: 360
    }
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 2;
  const totalPages = Math.ceil(mockOrders.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedOrders = mockOrders.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="profile-section-panel">
      <h2 className="profile-section-title serif-title">Orders History</h2>
      
      {mockOrders.length === 0 ? (
        <div className="empty-orders-box">
          <p className="no-orders-text">No order transaction history recorded on this member profile.</p>
        </div>
      ) : (
        <>
          <div className="orders-timeline-list">
            {paginatedOrders.map((order) => (
              <div key={order.id} className="order-history-card">
                {/* Card Header */}
                <div className="order-card-header">
                  <div>
                    <span className="order-ref-label">ORDER ID</span>
                    <h3 className="order-ref-val">{order.id}</h3>
                  </div>
                  <div>
                    <span className="order-ref-label text-right">DATE</span>
                    <p className="order-ref-val text-right">{order.date}</p>
                  </div>
                  <div>
                    <span className="order-ref-label text-right">STATUS</span>
                    <span className={`order-status-badge ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Items List */}
                <div className="order-card-body">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-card-item-row">
                      <div className="order-item-desc">
                        <span className="order-item-qty">{item.qty}x</span>
                        <div>
                          <p className="order-item-name">{item.name}</p>
                          <span className="order-item-volume">{item.volume} ML</span>
                        </div>
                      </div>
                      <span className="order-item-price">₹{item.price * item.qty}</span>
                    </div>
                  ))}
                </div>

                {/* Card Footer Calculations */}
                <div className="order-card-footer">
                  <span className="order-shipping-summary">
                    {order.shippingFee === 0 ? 'Complimentary Shipping Included' : `Shipping: ₹${order.shippingFee}`}
                  </span>
                  <div className="order-grand-total">
                    <span>Grand Total</span>
                    <span className="total-gold">₹{order.total}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default ProfileOrders;

