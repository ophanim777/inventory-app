const pool = require("../db/pool");

async function seed() {
  await pool.query(`
    INSERT INTO categories(name, description)
    VALUES
    ('Guitar', 'All guitars'),
    ('Keyboard', 'Keyboard instruments');
  `);

  await pool.query(`
    INSERT INTO items
    (name, description, price, stock, brand, category_id)
    VALUES
    ('Fender Stratocaster', 'Electric guitar', 1200, 5, 'Fender', 1),
    ('Yamaha PSR', 'Keyboard piano', 500, 3, 'Yamaha', 2);
  `);

  console.log("Seed complete");
  process.exit();
}

seed();