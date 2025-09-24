import { useState } from 'react';
import { Card, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { propertyService } from '../services/propertyService';

const AddPropertyForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        location: '',
        description: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        if (!formData.title || !formData.price || !formData.location || !formData.description) {
            setMessage('Please fill in all required fields.');
            return;
        }

        setLoading(true);
        setMessage('');

        try {
            const newListing = await propertyService.addListing(formData);
            setMessage('Property listing added successfully!');
            setFormData({ title: '', price: '', location: '', description: '' });

            setTimeout(() => {
                navigate('/');
            }, 2000);
        } catch (error) {
            setMessage('Error adding listing. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid">
            <div className="mb-4 d-flex flex-column flex-lg-row align-items-start align-items-lg-center justify-content-between">
                <div className="mb-3 mb-lg-0">
                    <h2 className="display-6 fw-bold text-dark mb-2">Add New Property Listing</h2>
                </div>
                <Button
                    variant="outline-primary"
                    onClick={() => navigate('/')}
                    size="lg"
                    className="fw-semibold d-flex align-items-center"
                    style={{
                        borderWidth: '2px',
                        transition: 'all 0.3s ease'
                    }}>
                    Back to Properties
                </Button>
            </div>

            <Card className="shadow-lg border-0">
                <Card.Header
                    className="border-0"
                    style={{
                        background: 'linear-gradient(135deg, #e3f2fd 0%, #f8f9fa 50%, #e3f2fd 100%)',
                        padding: '2rem'
                    }}
                >
                    <div className="d-flex align-items-center">
                            <h3 className="fw-bold text-dark mb-1">Property Information</h3>
                    </div>
                </Card.Header>

                <Card.Body className="p-4">
                    <Row className="g-4">
                        <Col lg={12}>
                            <Form.Group>
                                <Form.Label className="fw-semibold text-dark fs-6 mb-2">
                                    Property Title *
                                </Form.Label>
                                <Form.Control
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    size="lg"
                                    className="shadow-sm"
                                    style={{
                                        borderRadius: '12px',
                                        border: '1px solid #ced4da',
                                        transition: 'all 0.3s ease'
                                    }}
                                />
                            </Form.Group>
                        </Col>

                        <Col lg={6}>
                            <Form.Group>
                                <Form.Label className="fw-semibold text-dark fs-6 mb-2">
                                    Monthly Rent *
                                </Form.Label>
                                <Form.Control
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    size="lg"
                                    min="0"
                                    className="shadow-sm"
                                    style={{
                                        borderRadius: '12px',
                                        border: '1px solid #ced4da',
                                        transition: 'all 0.3s ease'
                                    }}
                                />
                            </Form.Group>
                        </Col>

                        <Col lg={6}>
                            <Form.Group>
                                <Form.Label className="fw-semibold text-dark fs-6 mb-2">
                                    Location *
                                </Form.Label>
                                <Form.Control
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    size="lg"
                                    className="shadow-sm"
                                    style={{
                                        borderRadius: '12px',
                                        border: '1px solid #ced4da',
                                        transition: 'all 0.3s ease'
                                    }}
                                />
                            </Form.Group>
                        </Col>

                        <Col lg={12}>
                            <Form.Group>
                                <Form.Label className="fw-semibold text-dark fs-6 mb-2">
                                    Property Description *
                                </Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={5}
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="shadow-sm"
                                    style={{
                                        borderRadius: '12px',
                                        border: '1px solid #ced4da',
                                        transition: 'all 0.3s ease',
                                        resize: 'vertical'
                                    }}
                                />
                                <Form.Text className="text-muted">
                                    Minimum 50 characters.
                                </Form.Text>
                            </Form.Group>
                        </Col>
                    </Row>

                    {message && (
                        <Row className="mt-4">
                            <Col>
                                <Alert
                                    variant={message.includes('successfully') ? 'success' : 'danger'}
                                    className="d-flex align-items-center border-0"
                                    style={{
                                        borderRadius: '12px',
                                        borderLeft: `4px solid ${message.includes('successfully') ? '#28a745' : '#dc3545'}`
                                    }}
                                >
                                    <span className="fw-medium">{message}</span>
                                </Alert>
                            </Col>
                        </Row>
                    )}

                    <Row className="mt-4 pt-4 border-top">
                        <Col>
                            <div className="d-flex flex-column flex-sm-row gap-3">
                                <Button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    size="lg"
                                    className="flex-fill fw-semibold d-flex align-items-center justify-content-center"
                                    style={{
                                        background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
                                        border: 'none',
                                        borderRadius: '12px',
                                        boxShadow: '0 4px 8px rgba(0, 123, 255, 0.3)',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    Add Property Listing
                                </Button>
                                <Button
                                    variant="outline-secondary"
                                    onClick={() => navigate('/')}
                                    size="lg"
                                    className="px-4 fw-semibold d-flex align-items-center justify-content-center"
                                    style={{
                                        borderWidth: '2px',
                                        borderRadius: '12px',
                                    }}>
                                    Cancel
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        </div>
    );
};

export default AddPropertyForm;