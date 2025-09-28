const sqlite3 = require('sqlite3').verbose();

// The database will be created in the `backend` directory
const db = new sqlite3.Database('./backend/colc.db', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    createTables();
  }
});

function createTables() {
  const commands = [
    `CREATE TABLE IF NOT EXISTS states (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    )`,
    `CREATE TABLE IF NOT EXISTS cities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      state_id INTEGER NOT NULL,
      FOREIGN KEY (state_id) REFERENCES states (id)
    )`,
    `CREATE TABLE IF NOT EXISTS cpi_data (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      location_type TEXT NOT NULL, -- 'city' or 'state'
      location_id INTEGER NOT NULL,
      year INTEGER NOT NULL,
      month INTEGER NOT NULL,
      cpi_food_beverages REAL,
      cpi_pan_tobacco_intoxicants REAL,
      cpi_clothing_footwear REAL,
      cpi_housing REAL,
      cpi_fuel_light REAL,
      cpi_miscellaneous REAL,
      cpi_general REAL,
      source TEXT,
      UNIQUE(location_type, location_id, year, month)
    )`,
    `CREATE TABLE IF NOT EXISTS rent_data (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      city_id INTEGER NOT NULL,
      rent_avg REAL,
      source TEXT,
      last_updated TEXT,
      FOREIGN KEY (city_id) REFERENCES cities (id)
    )`,
    `CREATE TABLE IF NOT EXISTS run_count (
      id INTEGER PRIMARY KEY,
      count INTEGER NOT NULL DEFAULT 0
    )`,
    `INSERT OR IGNORE INTO run_count (id, count) VALUES (1, 0)`
  ];

  db.serialize(() => {
    commands.forEach(command => {
      db.run(command, (err) => {
        if (err) {
          console.error('Error executing command:', command);
          console.error(err.message);
        }
      });
    });
    console.log('All tables created or already exist.');
  });

  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Closed the database connection.');
  });
}