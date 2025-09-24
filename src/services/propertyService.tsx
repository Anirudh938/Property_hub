import { mockListings } from '../mock.js';

export const propertyService = {
    getAllListings: () => {
        return new Promise((resolve) => {
            setTimeout(() => resolve([...mockListings]), 500);
        });
    },

    getListingById: (id) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const listing = mockListings.find(l => l.id === parseInt(id));
                resolve(listing);
            }, 300);
        });
    },

    addListing: (listing) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newListing = {
                    ...listing,
                    id: Date.now(),
                    price: parseInt(listing.price.replace(/[^0-9]/g, '')),
                    priceDisplay: listing.price,
                    fullLocation: listing.location
                };
                mockListings.push(newListing);
                resolve(newListing);
            }, 500);
        });
    },

    searchListings: (searchType, searchValue, keyword = '') => {
        return new Promise((resolve) => {
            setTimeout(() => {
                let filtered = [...mockListings];
                if (searchType && searchValue) {
                    if (searchType === 'location') {
                        filtered = filtered.filter(listing =>
                            listing.location.toLowerCase().includes(searchValue.toLowerCase()) ||
                            listing.city.toLowerCase().includes(searchValue.toLowerCase())
                        );
                    } else if (searchType === 'price') {
                        const priceRange = searchValue.split('-');
                        if (priceRange.length === 2) {
                            const minPrice = parseInt(priceRange[0]);
                            const maxPrice = parseInt(priceRange[1]);
                            filtered = filtered.filter(listing =>
                                listing.price >= minPrice && listing.price <= maxPrice
                            );
                        } else if (searchValue === '5000+') {
                            filtered = filtered.filter(listing => listing.price >= 5000);
                        }
                    }
                }
                if (keyword.trim()) {
                    filtered = filtered.filter(listing =>
                        listing.title.toLowerCase().includes(keyword.toLowerCase()) ||
                        listing.description.toLowerCase().includes(keyword.toLowerCase()) ||
                        listing.fullLocation.toLowerCase().includes(keyword.toLowerCase())
                    );
                }
                resolve(filtered);
            }, 400);
        });
    }
};