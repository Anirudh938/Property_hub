import  { useState, useEffect, useCallback, useMemo } from 'react';
import { Card, Form, Button, Row, Col, Spinner } from 'react-bootstrap';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { propertyService } from '../services/propertyService';
import { getUniqueLocations, getPriceRanges } from '../mock';
import { useNavigate } from 'react-router-dom';

ModuleRegistry.registerModules([AllCommunityModule]);


const PropertyListing = () => {
    const navigate = useNavigate();
    const [listings, setListings] = useState([]);
    const [allListings, setAllListings] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchType, setSearchType] = useState('');
    const [searchValue, setSearchValue] = useState('');
    const [keyword, setKeyword] = useState('');

    const locations = useMemo(() => getUniqueLocations(), []);
    const priceRanges = useMemo(() => getPriceRanges(), []);

    useEffect(() => {
        loadAllListings();
    }, []);

    const loadAllListings = async () => {
        setLoading(true);
        try {
            const data = await propertyService.getAllListings();
            setAllListings(data);
            setListings(data);
        } catch (error) {
            console.error('Error loading listings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        if (!searchType && !searchValue && !keyword.trim()) {
            setListings(allListings);
            return;
        }

        setLoading(true);
        try {
            const results = await propertyService.searchListings(searchType, searchValue, keyword);
            setListings(results);
        } catch (error) {
            console.error('Error searching listings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setSearchType('');
        setSearchValue('');
        setKeyword('');
        setListings(allListings);
    };

    const ViewButtonRenderer = useCallback((props) => {
        return (
            <Button
                variant="primary"
                size="sm"
                onClick={() => navigate(`/property/${props.data.id}`)}
                className="d-flex align-items-center"
                style={{
                    background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
                    border: 'none',
                    borderRadius: '6px',
                    boxShadow: '0 2px 4px rgba(0, 123, 255, 0.3)'
                }}>
                View
            </Button>
        );
    }, [navigate]);

    const columnDefs = useMemo(() => [
        {
            headerName: 'Property Title',
            field: 'title',
            flex: 2,
            sortable: true,
            filter: true,
            cellRenderer: (params) => (
                <div className="fw-semibold text-dark py-2">{params.value}</div>
            )
        },
        {
            headerName: 'Price',
            field: 'priceDisplay',
            flex: 1,
            sortable: true,
            filter: true,
            cellRenderer: (params) => (
                <div className="fw-bold text-success py-2">{params.value}</div>
            ),
            comparator: (valueA, valueB) => {
                const priceA = parseInt(valueA.replace(/[^0-9]/g, ''));
                const priceB = parseInt(valueB.replace(/[^0-9]/g, ''));
                return priceA - priceB;
            }
        },
        {
            headerName: 'Location',
            field: 'fullLocation',
            flex: 1.5,
            sortable: true,
            filter: true,
            cellRenderer: (params) => (
                    <span className="text-muted">{params.value}</span>
            )
        },
        {
            headerName: 'Description',
            field: 'description',
            flex: 3,
            sortable: false,
            filter: true,
            cellRenderer: (params) => {
                const description = params.value;
                const truncated = description.length > 120 ? description.substring(0, 120) + '...' : description;
                return <div className="text-muted py-2" style={{ lineHeight: '1.4' }}>{truncated}</div>;
            }
        },
        {
            headerName: 'Actions',
            field: 'action',
            flex: 1,
            sortable: false,
            filter: false,
            cellRenderer: ViewButtonRenderer,
            cellStyle: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px'
            }
        }
    ], [ViewButtonRenderer]);

    const defaultColDef = useMemo(() => ({
        resizable: true,
        sortable: true,
        filter: true
    }), []);

    if (loading && listings.length === 0) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
                <div className="text-center">
                    <Spinner animation="border" variant="primary" className="mb-3" />
                    <h5 className="text-muted">Loading properties...</h5>
                </div>
            </div>
        );
    }

    return (
        <div className="w-100">
            {/* Search Bar Section */}
            <Card className="mb-4 shadow-sm border-0">
                <Card.Header
                    className="text-white d-flex align-items-center"
                    style={{
                        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                        border: 'none',
                        borderBottom: '1px solid #dee2e6'
                    }}>
                </Card.Header>

                <Card.Body className="p-4">
                    <Row className="g-3">
                        <Col lg={3} md={6}>
                            <Form.Group>
                                <Form.Label className="fw-semibold text-dark">Search Filter</Form.Label>
                                <Form.Select
                                    value={searchType}
                                    onChange={(e) => {
                                        setSearchType(e.target.value);
                                        setSearchValue('');
                                    }}
                                    className="shadow-sm">
                                    <option value="">All Properties</option>
                                    <option value="location">By Location</option>
                                    <option value="price">By Price Range</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        <Col lg={3} md={6}>
                            <Form.Group>
                                <Form.Label className="fw-semibold text-dark">
                                    {searchType === 'location' ? 'Select Location' : searchType === 'price' ? 'Price Range' : 'Filter Value'}
                                </Form.Label>
                                <Form.Select
                                    value={searchValue}
                                    onChange={(e) => setSearchValue(e.target.value)}
                                    disabled={!searchType}
                                    className="shadow-sm"
                                >
                                    <option value="">
                                        {!searchType ? 'Choose filter first' :
                                            searchType === 'location' ? 'Any Location' : 'Any Price'}
                                    </option>
                                    {searchType === 'location' && locations.map(location => (
                                        <option key={location} value={location}>{location}</option>
                                    ))}
                                    {searchType === 'price' && priceRanges.map(range => (
                                        <option key={range} value={range}>
                                            {range === '5000+' ? '$5,000+' : `$${range.replace('-', ' - $')}`}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        {/* Keyword Search */}
                        <Col lg={3} md={6}>
                            <Form.Group>
                                <Form.Label className="fw-semibold text-dark">Keywords</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                    placeholder="Search by title, description..."
                                    className="shadow-sm"
                                />
                            </Form.Group>
                        </Col>

                        <Col lg={3} md={6} className="d-flex flex-column justify-content-end">
                            <div className="d-grid gap-2">
                                <Button
                                    variant="primary"
                                    onClick={handleSearch}
                                    disabled={loading}
                                    className="fw-semibold"
                                    style={{
                                        background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
                                        border: 'none',
                                        boxShadow: '0 2px 4px rgba(0, 123, 255, 0.3)'
                                    }}
                                >
                                    {loading ? (
                                        <>
                                            <Spinner as="span" animation="border" size="sm" className="me-2" />
                                            Searching...
                                        </>
                                    ) : (
                                        <>
                                            Search Properties
                                        </>
                                    )}
                                </Button>
                                <Button
                                    variant="secondary"
                                    onClick={handleReset}
                                    className="fw-semibold"
                                >
                                    Reset Filters
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>

            {/* AG-Grid Section */}
            <Card className="shadow-sm border-0">
                <Card.Header
                    className="d-flex justify-content-between align-items-center"
                    style={{
                        background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
                        border: 'none',
                        borderBottom: '1px solid #2196f3'
                    }}>
                    <div className="d-flex align-items-center">
                            <h4 className="mb-1 fw-bold text-dark">Property Listings</h4>
                    </div>
                </Card.Header>

                <Card.Body className="p-0">
                    <div className="ag-theme-bootstrap w-100" style={{ height: 600 }}>
                        <AgGridReact
                            rowData={listings}
                            columnDefs={columnDefs}
                            defaultColDef={defaultColDef}
                            pagination={true}
                            paginationPageSize={12}
                            animateRows={true}
                            rowSelection="single"
                            loading={loading}
                            rowHeight={60}
                            headerHeight={50}
                        />
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
};

export default PropertyListing;