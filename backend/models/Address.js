const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['Point'],
        required: true
    },
    coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
        validate: {
            validator: (coordinates) => coordinates.length === 2,
            message: 'Location must include longitude and latitude'
        }
    }
}, { _id: false });

/**
 * Reusable Address sub-schema
 * Used as embedded subdoc in User (addresses[]) and restaurantDetails.businessAddress
 * 2dsphere index is defined at the parent schema level where needed.
 */
const addressSchema = new mongoose.Schema(
    {
        label: {
            type: String,
            trim: true,
            default: 'Home' // "Home", "Work", "Other"
        },
        fullName: {
            type: String,
            trim: true
        },
        phone: {
            type: String,
            trim: true
        },
        street: {
            type: String,
            required: [true, 'Street is required'],
            trim: true
        },
        landmark: {
            type: String,
            trim: true,
            default: ''
        },
        area: {
            type: String,
            trim: true,
            default: ''
        },
        city: {
            type: String,
            required: [true, 'City is required'],
            trim: true
        },
        state: {
            type: String,
            required: [true, 'State is required'],
            trim: true
        },
        country: {
            type: String,
            trim: true,
            default: 'India'
        },
        postalCode: {
            type: String,
            required: [true, 'Postal code is required'],
            trim: true
        },
        // Omit the whole GeoJSON point when coordinates are unavailable.
        // A partial { type: 'Point' } is invalid for the 2dsphere index.
        location: { type: locationSchema, default: undefined }
    },
    { _id: true } // each address gets its own _id for reference
);

module.exports = addressSchema;
