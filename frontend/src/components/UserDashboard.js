import React, { useState, useEffect } from 'react';
import { Container, Card, Alert, Row, Col, Badge, Spinner } from 'react-bootstrap';
import userService from '../services/userService';

const UserDashboard = ({ currentUser }) => {
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await userService.getUserProfile();
      setUserProfile(response.data);
    } catch (error) {
      setError('Failed to fetch user profile');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING':
        return <Badge bg="warning" className="fs-6">Pending Approval</Badge>;
      case 'APPROVED':
        return <Badge bg="success" className="fs-6">Approved</Badge>;
      case 'REJECTED':
        return <Badge bg="danger" className="fs-6">Rejected</Badge>;
      default:
        return <Badge bg="secondary" className="fs-6">{status}</Badge>;
    }
  };

  const getStatusMessage = (status) => {
    switch (status) {
      case 'PENDING':
        return {
          variant: 'warning',
          message: 'Your account is currently pending approval by an administrator. You will receive an email notification once your account status is updated.'
        };
      case 'APPROVED':
        return {
          variant: 'success',
          message: 'Congratulations! Your account has been approved. You now have full access to the platform.'
        };
      case 'REJECTED':
        return {
          variant: 'danger',
          message: 'Unfortunately, your account application has been rejected. Please contact support if you believe this was an error.'
        };
      default:
        return null;
    }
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

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  const statusInfo = userProfile ? getStatusMessage(userProfile.status) : null;

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8}>
          <div className="text-center mb-5">
            <h1 className="display-5 fw-bold text-primary">Welcome to Your Dashboard</h1>
            <p className="lead text-muted">Manage your account and view your status</p>
          </div>

          {statusInfo && (
            <Alert variant={statusInfo.variant} className="mb-4">
              <Alert.Heading>Account Status Update</Alert.Heading>
              <p className="mb-0">{statusInfo.message}</p>
            </Alert>
          )}

          <Card className="shadow-lg mb-4">
            <Card.Header className="bg-primary text-white">
              <h4 className="mb-0">Profile Information</h4>
            </Card.Header>
            <Card.Body className="p-4">
              {userProfile ? (
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <strong className="text-muted">Full Name:</strong>
                      <p className="mb-0 fs-5">{userProfile.firstName} {userProfile.lastName}</p>
                    </div>
                    <div className="mb-3">
                      <strong className="text-muted">Username:</strong>
                      <p className="mb-0 fs-5">{userProfile.username}</p>
                    </div>
                    <div className="mb-3">
                      <strong className="text-muted">Email:</strong>
                      <p className="mb-0 fs-5">{userProfile.email}</p>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <strong className="text-muted">Account Status:</strong>
                      <div className="mt-1">
                        {getStatusBadge(userProfile.status)}
                      </div>
                    </div>
                    <div className="mb-3">
                      <strong className="text-muted">Member Since:</strong>
                      <p className="mb-0 fs-5">
                        {new Date(userProfile.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    {userProfile.approvedAt && (
                      <div className="mb-3">
                        <strong className="text-muted">Approved On:</strong>
                        <p className="mb-0 fs-5">
                          {new Date(userProfile.approvedAt).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </Col>
                </Row>
              ) : (
                <p>Unable to load profile information.</p>
              )}

              {userProfile?.approvalComments && (
                <div className="mt-4 p-3 bg-light rounded">
                  <strong className="text-muted">Admin Comments:</strong>
                  <p className="mb-0 mt-2">{userProfile.approvalComments}</p>
                </div>
              )}
            </Card.Body>
          </Card>

          <Card className="shadow">
            <Card.Header className="bg-info text-white">
              <h5 className="mb-0">What's Next?</h5>
            </Card.Header>
            <Card.Body>
              {userProfile?.status === 'PENDING' && (
                <div>
                  <h6 className="text-warning">⏳ Waiting for Approval</h6>
                  <p>Your application is being reviewed by our administrators. This process typically takes 1-2 business days.</p>
                  <ul>
                    <li>You will receive an email notification when your status changes</li>
                    <li>Check this dashboard regularly for updates</li>
                    <li>Contact support if you have any questions</li>
                  </ul>
                </div>
              )}
              
              {userProfile?.status === 'APPROVED' && (
                <div>
                  <h6 className="text-success">🎉 You're All Set!</h6>
                  <p>Your account is now active. You can now:</p>
                  <ul>
                    <li>Access all platform features</li>
                    <li>Update your profile information</li>
                    <li>Contact support for any assistance</li>
                  </ul>
                </div>
              )}
              
              {userProfile?.status === 'REJECTED' && (
                <div>
                  <h6 className="text-danger">❌ Account Rejected</h6>
                  <p>If you believe this was an error, please:</p>
                  <ul>
                    <li>Review the admin comments above (if provided)</li>
                    <li>Contact our support team for clarification</li>
                    <li>You may reapply after addressing the issues</li>
                  </ul>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default UserDashboard;
