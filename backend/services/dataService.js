const db = require('../database/connection');

/**
 * Retrieves a list of all states and UTs.
 * @returns {Promise<Array>} A promise that resolves to an array of state objects.
 */
function getStates() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM states ORDER BY name ASC', [], (err, rows) => {
      if (err) {
        reject(err);
      }
      resolve(rows);
    });
  });
}

/**
 * Retrieves cities for a given state name.
 * @param {string} stateName - The name of the state.
 * @returns {Promise<Array>} A promise that resolves to an array of city objects.
 */
function getCitiesByState(stateName) {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT c.id, c.name FROM cities c
      JOIN states s ON c.state_id = s.id
      WHERE s.name = ?
      ORDER BY c.name ASC
    `;
    db.all(query, [stateName], (err, rows) => {
      if (err) {
        reject(err);
      }
      resolve(rows);
    });
  });
}

/**
 * Gets the current run count.
 * @returns {Promise<number>} A promise that resolves to the run count.
 */
function getRunCount() {
  return new Promise((resolve, reject) => {
    db.get('SELECT count FROM run_count WHERE id = 1', [], (err, row) => {
      if (err) {
        reject(err);
      }
      resolve(row ? row.count : 0);
    });
  });
}

/**
 * Increments the run count.
 * @returns {Promise<void>}
 */
function incrementRunCount() {
  return new Promise((resolve, reject) => {
    db.run('UPDATE run_count SET count = count + 1 WHERE id = 1', [], (err) => {
      if (err) {
        reject(err);
      }
      resolve();
    });
  });
}

// Placeholder functions for data ingestion.
// These would be called by the ingestion scripts.

async function insertCpiData(data) {
  // This function would contain the logic to insert CPI data into the cpi_data table.
  console.log('Placeholder for insertCpiData', data);
  return Promise.resolve();
}

async function insertRentData(data) {
  // This function would contain the logic to insert rent data into the rent_data table.
  console.log('Placeholder for insertRentData', data);
  return Promise.resolve();
}

module.exports = {
  getStates,
  getCitiesByState,
  getRunCount,
  incrementRunCount,
  insertCpiData,
  insertRentData,
};