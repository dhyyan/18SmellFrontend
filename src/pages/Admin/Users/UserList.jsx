import React, { useState, useEffect } from 'react';
import api from '../../../services/api';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/admin/users'); // Use actual endpoint
      setUsers(response.data.data || response.data || []);
    } catch (error) {
      console.error('Error fetching users', error);
      setUsers([
        { _id: '1', name: 'John Doe', email: 'john@example.com', isBlocked: false },
        { _id: '2', name: 'Jane Smith', email: 'jane@example.com', isBlocked: true },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleBlock = async (userId, currentStatus) => {
    try {
      // Mock API call to toggle block status
      // await api.put(`/admin/users/${userId}/block`, { isBlocked: !currentStatus });
      setUsers(users.map(user => 
        user._id === userId ? { ...user, isBlocked: !currentStatus } : user
      ));
    } catch (error) {
      console.error('Error updating user status', error);
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Users Management</h1>
      </div>

      <div className="admin-table-container">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>Loading users...</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td style={{ fontWeight: 500 }}>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`status-badge ${user.isBlocked ? 'status-inactive' : 'status-active'}`}>
                      {user.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td>
                    <button 
                      className={`admin-btn ${user.isBlocked ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                      style={{ padding: '6px 12px', fontSize: '12px' }}
                      onClick={() => handleToggleBlock(user._id, user.isBlocked)}
                    >
                      {user.isBlocked ? 'Unblock User' : 'Block User'}
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '40px' }}>No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UserList;
