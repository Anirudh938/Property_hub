import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import PropertyListing from './components/PropertyListing';
import PropertyDetails from './components/PropertyDetails';
import AddPropertyForm from './components/AddProperty';

// Main App Component with Router
export default function App() {
    return (
        <Router>
            <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa', minWidth: '98vw'}}>
                <Header />
                <main className="container-fluid py-4">
                    <Routes>
                        <Route path="/" element={<PropertyListing />} />
                        <Route path="/properties" element={<PropertyListing />} />
                        <Route path="/property/:id" element={<PropertyDetails />} />
                        <Route path="/newProperty" element={<AddPropertyForm />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}