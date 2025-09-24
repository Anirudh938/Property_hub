export const mockListings = [
    {
        id: 1,
        title: "Modern Downtown Apartment",
        price: 2500,
        priceDisplay: "$2,500/month",
        location: "Downtown",
        city: "New York",
        fullLocation: "Downtown, New York",
        description: "Beautiful 2-bedroom apartment with city views, modern amenities, and walking distance to subway stations."
    },
    {
        id: 2,
        title: "Cozy Suburban House",
        price: 1800,
        priceDisplay: "$1,800/month",
        location: "Brooklyn",
        city: "New York",
        fullLocation: "Brooklyn, New York",
        description: "Charming 3-bedroom house with garden, perfect for families. Quiet neighborhood with great schools nearby."
    },
    {
        id: 3,
        title: "Luxury Studio Loft",
        price: 3200,
        priceDisplay: "$3,200/month",
        location: "Manhattan",
        city: "New York",
        fullLocation: "Manhattan, New York",
        description: "High-end studio loft with exposed brick walls, floor-to-ceiling windows, and premium finishes."
    },
    {
        id: 4,
        title: "Waterfront Condo",
        price: 2900,
        priceDisplay: "$2,900/month",
        location: "Queens",
        city: "New York",
        fullLocation: "Queens, New York",
        description: "Stunning waterfront condo with panoramic views, balcony, and access to building amenities including gym and pool."
    },
    {
        id: 5,
        title: "Historic Brownstone",
        price: 4500,
        priceDisplay: "$4,500/month",
        location: "Upper West Side",
        city: "New York",
        fullLocation: "Upper West Side, New York",
        description: "Elegant 4-bedroom brownstone with original hardwood floors, fireplace, and private backyard."
    },
    {
        id: 6,
        title: "Beach House Rental",
        price: 3500,
        priceDisplay: "$3,500/month",
        location: "Miami Beach",
        city: "Miami",
        fullLocation: "Miami Beach, Florida",
        description: "Stunning beachfront property with ocean views and private beach access."
    },
    {
        id: 7,
        title: "Mountain Cabin",
        price: 1200,
        priceDisplay: "$1,200/month",
        location: "Aspen",
        city: "Colorado",
        fullLocation: "Aspen, Colorado",
        description: "Cozy mountain retreat perfect for skiing and outdoor enthusiasts."
    },
    {
        id: 8,
        title: "City Center Penthouse",
        price: 5500,
        priceDisplay: "$5,500/month",
        location: "Downtown",
        city: "Los Angeles",
        fullLocation: "Downtown, Los Angeles",
        description: "Luxury penthouse with panoramic city views and rooftop terrace."
    }
];

// Get unique locations and price ranges for dropdowns
export const getUniqueLocations = () => {
    const locations = new Set();
    mockListings.forEach(listing => {
        locations.add(listing.location);
        locations.add(listing.city);
    });
    return Array.from(locations).sort();
};

export const getPriceRanges = () => [
    '0-1500',
    '1500-2500',
    '2500-3500',
    '3500-5000',
    '5000+'
];