const pool = require("../db/pool");

exports.getAllItems = async (req, res) => {
  const result = await pool.query(`
    SELECT items.*, categories.name AS category_name
    FROM items
    JOIN categories
    ON items.category_id = categories.id
  `);

  res.render("items/index", {
    items: result.rows,
  });
};

exports.createItemForm = async (req, res) => {
  const categories = await pool.query("SELECT * FROM categories");

  res.render("items/form", {
    categories: categories.rows,
  });
};