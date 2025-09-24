import { useState, useEffect } from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { propertyService } from '../services/propertyService';

const PropertyDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperty = async () => {
            setLoading(true);
            try {
                const property = await propertyService.getListingById(id);
                setListing(property);
            } catch (error) {
                console.error('Error fetching property:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProperty();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
                <div className="text-center">
                    <div className="spinner-border text-primary mb-3" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <h5 className="text-muted">Loading property details...</h5>
                </div>
            </div>
        );
    }

    if (!listing) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
                <h5 className="text-muted">Property not found</h5>
            </div>
        );
    }

    return (
        <div className="container-fluid">
            <div className="mb-4 d-flex flex-column flex-lg-row align-items-start align-items-lg-center justify-content-between">
                <div className="mb-3 mb-lg-0">
                    <h2 className="display-6 fw-bold text-dark mb-2">Property Details</h2>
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
                    }}>
                </Card.Header>

                <Card.Body className="p-4">
                    <Row className="g-4">
                        <Col lg={12}>
                            <div className="mb-3">
                                <label className="fw-semibold text-dark fs-6 mb-2">
                                    Property Title
                                </label>
                                <div
                                    className="form-control-lg bg-light border-0 p-3"
                                    style={{
                                        borderRadius: '12px',
                                        fontSize: '1.1rem'
                                    }}
                                >
                                    {listing.title}
                                </div>
                            </div>
                        </Col>

                        {/* Price */}
                        <Col lg={6}>
                            <div className="mb-3">
                                <label className="fw-semibold text-dark fs-6 mb-2">
                                    Monthly Rent
                                </label>
                                <div
                                    className="form-control-lg bg-light border-0 p-3 fw-bold text-success"
                                    style={{
                                        borderRadius: '12px',
                                        fontSize: '1.2rem'
                                    }}>
                                    {listing.priceDisplay}
                                </div>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="mb-3">
                                <label className="fw-semibold text-dark fs-6 mb-2">
                                    Location
                                </label>
                                <div
                                    className="form-control-lg bg-light border-0 p-3"
                                    style={{
                                        borderRadius: '12px',
                                        fontSize: '1.1rem'
                                    }}>
                                    {listing.fullLocation}
                                </div>
                            </div>
                        </Col>

                        {/* Description */}
                        <Col lg={12}>
                            <div className="mb-3">
                                <label className="fw-semibold text-dark fs-6 mb-2">
                                    Property Description
                                </label>
                                <div
                                    className="bg-light border-0 p-3"
                                    style={{
                                        borderRadius: '12px',
                                        minHeight: '120px',
                                        fontSize: '1rem',
                                        lineHeight: '1.6'
                                    }}>
                                    {listing.description}
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Card.Body>

            </Card>
        </div>
    );
};

export default PropertyDetails;