const db = require('../database/connection');

// --- Base Basket Configuration ---
// These are All-India default monthly consumption amounts.
// These should be configurable in a real application.
const baseBasket = {
  // Amounts in a suitable unit, e.g., kg for food, litres for fuel.
  food: 30, // example value
  transport: 50, // example value
  utilities: 100, // example value
};

const householdCoefficients = {
  Student: { food: 0.8, housing: 0.5, transport: 0.7, utilities: 0.6 },
  Single: { food: 1.0, housing: 1.0, transport: 1.0, utilities: 1.0 },
  Couple: { food: 1.8, housing: 1.2, transport: 1.5, utilities: 1.3 },
  Family: { food: 3.0, housing: 1.5, transport: 2.0, utilities: 1.8 }, // Family of 4
};

/**
 * Calculates the estimated cost of living for a given city and household type.
 * @param {number} cityId - The ID of the city.
 * @param {string} householdType - The type of household (e.g., 'Single', 'Family').
 * @returns {Promise<Object>} A promise that resolves to the calculation result.
 */
async function calculateCostOfLiving(cityId, householdType) {
  // 1. Fetch the latest data for the city (CPI and Rent)
  // This is a placeholder. In a real implementation, you would query the DB.
  const cpiData = await getLatestCpiData(cityId);
  const rentData = await getLatestRentData(cityId);

  // 2. Get the coefficient for the household type
  const coefficient = householdCoefficients[householdType];
  if (!coefficient) {
    throw new Error(`Invalid household type: ${householdType}`);
  }

  // 3. Calculate category costs
  // Formula: BaseAmount * CPI_Ratio * HouseholdCoefficient
  // The CPI ratio would be (City CPI / All-India CPI). Here we simplify.
  const foodCost = baseBasket.food * (cpiData.cpi_food_beverages / 100) * coefficient.food;
  const transportCost = baseBasket.transport * (cpiData.cpi_miscellaneous / 100) * coefficient.transport;
  const utilitiesCost = baseBasket.utilities * (cpiData.cpi_fuel_light / 100) * coefficient.utilities;

  // Rent is handled separately
  const rentCost = rentData.rent_avg * coefficient.housing;

  // 4. Sum to get the total
  const totalCost = foodCost + transportCost + utilitiesCost + rentCost;

  // 5. Assemble the result object
  return {
    cityId,
    householdType,
    monthlyTotal: totalCost.toFixed(2),
    confidence: cpiData.confidence, // 'Official' or 'Estimated'
    breakdown: {
      food: foodCost.toFixed(2),
      rent: rentCost.toFixed(2),
      transport: transportCost.toFixed(2),
      utilities: utilitiesCost.toFixed(2),
    },
    sources: [cpiData.source, rentData.source],
    timestamp: new Date().toISOString(),
  };
}

// --- Helper Functions (Placeholders) ---

/**
 * Placeholder to get the latest CPI data for a city.
 * In a real implementation, this would query the cpi_data table,
 * with fallback logic to state-level data if city data is missing.
 */
function getLatestCpiData(cityId) {
  // This is mock data.
  return Promise.resolve({
    cpi_food_beverages: 180.5, // Example index
    cpi_fuel_light: 160.2,
    cpi_miscellaneous: 155.8,
    confidence: 'Estimated', // or 'Official'
    source: 'MoSPI (Placeholder Data)',
  });
}

/**
 * Placeholder to get the latest rent data for a city.
 */
function getLatestRentData(cityId) {
  // This is mock data.
  return Promise.resolve({
    rent_avg: 15000, // Example average rent in INR
    source: 'Kaggle Dataset (Placeholder Data)',
  });
}

module.exports = {
  calculateCostOfLiving,
};