import React, { useState, useEffect } from 'react';
import { Container, Card, Button, Alert, Row, Col, Badge, Modal, Form, Spinner, Tab, Tabs } from 'react-bootstrap';
import userService from '../services/userService';

const AdminDashboard = ({ currentUser }) => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionType, setActionType] = useState('');
  const [comments, setComments] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [pendingResponse, allUsersResponse, statsResponse] = await Promise.all([
        userService.getPendingUsers(),
        userService.getAllUsers(),
        userService.getAdminStats()
      ]);
      
      setPendingUsers(pendingResponse.data);
      setAllUsers(allUsersResponse.data);
      setStats(statsResponse.data);
    } catch (error) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (user, action) => {
    setSelectedUser(user);
    setActionType(action);
    setComments('');
    setShowModal(true);
  };

  const confirmAction = async () => {
    if (!selectedUser || !actionType) return;

    setActionLoading(true);
    try {
      await userService.approveUser(
        selectedUser.id,
        actionType.toUpperCase(),
        comments
      );
      
      setShowModal(false);
      await fetchData(); // Refresh data
      
      Alert.success = true; // You might want to implement a proper success message system
    } catch (error) {
      setError('Failed to ' + actionType + ' user');
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING':
        return <Badge bg="warning">Pending</Badge>;
      case 'APPROVED':
        return <Badge bg="success">Approved</Badge>;
      case 'REJECTED':
        return <Badge bg="danger">Rejected</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const getRoleBadge = (role) => {
    return role === 'ADMIN' ? 
      <Badge bg="primary">Admin</Badge> : 
      <Badge bg="info">User</Badge>;
  };

  if (loading) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      </Container>
    );
  }

  return (
    <Container fluid className="py-4">
      <div className="admin-header p-4 mb-4 rounded">
        <h1 className="display-5 fw-bold mb-0">Admin Dashboard</h1>
        <p className="lead mb-0">Manage user onboarding and approvals</p>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="stats-card text-center">
            <Card.Body>
              <h3 className="display-4 fw-bold">{stats.pendingUsers || 0}</h3>
              <p className="mb-0">Pending Approvals</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="text-center bg-success text-white">
            <Card.Body>
              <h3 className="display-4 fw-bold">{stats.totalUsers || 0}</h3>
              <p className="mb-0">Total Users</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="text-center bg-info text-white">
            <Card.Body>
              <h3 className="display-4 fw-bold">
                {allUsers.filter(u => u.status === 'APPROVED').length}
              </h3>
              <p className="mb-0">Approved Users</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="text-center bg-warning text-dark">
            <Card.Body>
              <h3 className="display-4 fw-bold">
                {allUsers.filter(u => u.status === 'REJECTED').length}
              </h3>
              <p className="mb-0">Rejected Users</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Tabs defaultActiveKey="pending" className="mb-4">
        <Tab eventKey="pending" title={`Pending Users (${pendingUsers.length})`}>
          <Row>
            {pendingUsers.length === 0 ? (
              <Col>
                <Alert variant="info" className="text-center">
                  <h5>No pending users</h5>
                  <p>All user applications have been processed.</p>
                </Alert>
              </Col>
            ) : (
              pendingUsers.map(user => (
                <Col md={6} lg={4} key={user.id} className="mb-4">
                  <Card className="card-hover h-100">
                    <Card.Header className="bg-light">
                      <div className="d-flex justify-content-between align-items-center">
                        <strong>{user.username}</strong>
                        {getStatusBadge(user.status)}
                      </div>
                    </Card.Header>
                    <Card.Body>
                      <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
                      <p><strong>Email:</strong> {user.email}</p>
                      <p><strong>Applied:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
                    </Card.Body>
                    <Card.Footer className="bg-white">
                      <div className="d-grid gap-2">
                        <Button 
                          variant="success" 
                          size="sm"
                          onClick={() => handleAction(user, 'approved')}
                        >
                          Approve
                        </Button>
                        <Button 
                          variant="danger" 
                          size="sm"
                          onClick={() => handleAction(user, 'rejected')}
                        >
                          Reject
                        </Button>
                      </div>
                    </Card.Footer>
                  </Card>
                </Col>
              ))
            )}
          </Row>
        </Tab>

        <Tab eventKey="all" title={`All Users (${allUsers.length})`}>
          <Row>
            {allUsers.map(user => (
              <Col md={6} lg={4} key={user.id} className="mb-4">
                <Card className="card-hover h-100">
                  <Card.Header className="bg-light">
                    <div className="d-flex justify-content-between align-items-center">
                      <strong>{user.username}</strong>
                      <div>
                        {getRoleBadge(user.role)}
                        {' '}
                        {getStatusBadge(user.status)}
                      </div>
                    </div>
                  </Card.Header>
                  <Card.Body>
                    <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Joined:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
                    {user.approvedAt && (
                      <p><strong>Approved:</strong> {new Date(user.approvedAt).toLocaleDateString()}</p>
                    )}
                    {user.approvalComments && (
                      <p><strong>Comments:</strong> <small>{user.approvalComments}</small></p>
                    )}
                  </Card.Body>
                  {user.status === 'PENDING' && (
                    <Card.Footer className="bg-white">
                      <div className="d-grid gap-2">
                        <Button 
                          variant="success" 
                          size="sm"
                          onClick={() => handleAction(user, 'approved')}
                        >
                          Approve
                        </Button>
                        <Button 
                          variant="danger" 
                          size="sm"
                          onClick={() => handleAction(user, 'rejected')}
                        >
                          Reject
                        </Button>
                      </div>
                    </Card.Footer>
                  )}
                </Card>
              </Col>
            ))}
          </Row>
        </Tab>
      </Tabs>

      {/* Action Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {actionType === 'approved' ? 'Approve' : 'Reject'} User
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedUser && (
            <>
              <p>
                Are you sure you want to <strong>{actionType}</strong> the user{' '}
                <strong>{selectedUser.username}</strong>?
              </p>
              <Form.Group>
                <Form.Label>Comments (Optional)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Add any comments for the user..."
                />
              </Form.Group>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button 
            variant={actionType === 'approved' ? 'success' : 'danger'}
            onClick={confirmAction}
            disabled={actionLoading}
          >
            {actionLoading ? 'Processing...' : `${actionType === 'approved' ? 'Approve' : 'Reject'} User`}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AdminDashboard;
