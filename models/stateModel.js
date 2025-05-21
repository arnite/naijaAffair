const mongoose = require('mongoose');

const stateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    abbreviation: { type: String, required: true },
    capital: { type: String, required: true },
    currentGovernor: { type: String, required: true },
    touristCenters: { type: [String] },
    postalCodes: { type: [String] },
    languagesSpoken: { type: [String] },
    averagePopulation: { type: Number },
    numberOfLGAs: { type: Number },
    predominantReligion: { type: String },
    naturalResources: { type: [String] },
    airportAvailability: { type: Boolean },
    airports: { type: [String] }, // if multiple airports
    institutions: { type: [String] },
    isCapitalOfNigeria: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('State', stateSchema);
