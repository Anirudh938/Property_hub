import { Navbar, Nav, Container } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;

    return (
        <Navbar
            expand="lg"
            style={{
                background: 'linear-gradient(135deg, #007bff 0%, #0056b3 50%, #004085 100%)',
                boxShadow: '0 4px 20px rgba(0, 123, 255, 0.3)'
            }}
            variant="dark">
            <Container fluid>
                <Navbar.Brand
                    className="d-flex align-items-center"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate('/')}>
                    <div>
                        <h3 className="mb-0 fw-bold">Property Hub</h3>
                    </div>
                </Navbar.Brand>

                <Nav className="ms-auto">
                    <Nav.Link
                        onClick={() => navigate('/properties')}
                        className={`me-2 px-4 py-2 rounded fw-semibold d-flex align-items-center ${
                            currentPath === '/' || currentPath === '/properties' ? 'bg-light text-primary' : 'text-white'
                        }`}
                        style={{
                            backgroundColor: currentPath === '/' || currentPath === '/properties' ? '#fff' : 'rgba(255, 255, 255, 0.1)',
                            color: currentPath === '/' || currentPath === '/properties' ? '#007bff' : '#fff',
                            transition: 'all 0.3s ease',
                            textDecoration: 'none',
                            cursor: 'pointer'
                        }}>
                        Properties
                    </Nav.Link>

                    <Nav.Link
                        onClick={() => navigate('/newProperty')}
                        className={`px-4 py-2 rounded fw-semibold d-flex align-items-center ${
                            currentPath === '/newProperty' ? 'bg-light text-primary' : 'text-white'
                        }`}
                        style={{
                            backgroundColor: currentPath === '/newProperty' ? '#fff' : 'rgba(255, 255, 255, 0.1)',
                            color: currentPath === '/newProperty' ? '#007bff' : '#fff',
                            transition: 'all 0.3s ease',
                            textDecoration: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        Add Listing
                    </Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    );
};

export default Header;