import React, { useState, useEffect } from 'react';
import { customersAPI } from '../services/api';

function CustomerDetailsModal({ customerId, onClose }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCustomerDetails();
  }, [customerId]);

  const fetchCustomerDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await customersAPI.getCustomerDetails(customerId);
      setCustomer(response.data);
    } catch (err) {
      setError('Failed to load customer details');
      console.error('Error fetching customer details:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Customer Details</h2>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        {loading && <div className="loading">Loading...</div>}

        {error && <div className="error">{error}</div>}

        {customer && !loading && (
          <div>
            <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>
              {customer.first_name} {customer.last_name}
            </h3>

            {/* Customer Info */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <strong>Customer ID:</strong> {customer.customer_id}
                </div>
                <div>
                  <strong>Status:</strong>{' '}
                  <span
                    style={{
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      backgroundColor: customer.active ? '#d5f4e6' : '#fadbd8',
                      color: customer.active ? '#27ae60' : '#c0392b',
                      fontSize: '0.875rem'
                    }}
                  >
                    {customer.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div>
                  <strong>Email:</strong> {customer.email || 'N/A'}
                </div>
                <div>
                  <strong>Store ID:</strong> {customer.store_id}
                </div>
                <div>
                  <strong>Member Since:</strong> {formatDate(customer.create_date)}
                </div>
              </div>
            </div>

            {/* Address Info */}
            {customer.address && (
              <div style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#ecf0f1', borderRadius: '4px' }}>
                <h4 style={{ marginBottom: '0.5rem' }}>Address</h4>
                <div>{customer.address.address}</div>
                {customer.address.district && <div>{customer.address.district}</div>}
                <div>{customer.address.city}</div>
                {customer.address.postal_code && <div>{customer.address.postal_code}</div>}
                <div><strong>Phone:</strong> {customer.address.phone}</div>
              </div>
            )}

            {/* Rental Statistics */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ marginBottom: '0.5rem' }}>Rental Statistics</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ padding: '1rem', backgroundColor: '#e3f2fd', borderRadius: '4px', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2196f3' }}>
                    {customer.total_rentals || 0}
                  </div>
                  <div style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>Total Rentals</div>
                </div>
                <div style={{ padding: '1rem', backgroundColor: '#fff3cd', borderRadius: '4px', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9800' }}>
                    {customer.active_rentals || 0}
                  </div>
                  <div style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>Active Rentals</div>
                </div>
              </div>
            </div>

            {/* Rental History */}
            {customer.rentals && customer.rentals.length > 0 && (
              <div>
                <h4 style={{ marginBottom: '0.5rem' }}>Recent Rental History</h4>
                <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Film</th>
                        <th>Rented</th>
                        <th>Returned</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customer.rentals.map((rental) => (
                        <tr key={rental.rental_id}>
                          <td>{rental.film_title}</td>
                          <td>{formatDate(rental.rental_date)}</td>
                          <td>
                            {rental.return_date ? (
                              <span style={{ color: '#27ae60' }}>
                                {formatDate(rental.return_date)}
                              </span>
                            ) : (
                              <span style={{ color: '#e74c3c', fontWeight: '600' }}>
                                Not Returned
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CustomerDetailsModal;
