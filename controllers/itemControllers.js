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

exports.createItem = async (req, res) => {
  const {
    name,
    description,
    price,
    stock,
    brand,
    category_id,
  } = req.body;

  await pool.query(
    `
    INSERT INTO items
    (name, description, price, stock, brand, category_id)
    VALUES ($1,$2,$3,$4,$5,$6)
    `,
    [name, description, price, stock, brand, category_id]
  );

  res.redirect("/items");
};

exports.updateItemForm = async (req, res) => {

  const itemId = req.params.id;

  const itemResult = await pool.query(
    "SELECT * FROM items WHERE id = $1",
    [itemId]
  );

  const categoryResult = await pool.query(
    "SELECT * FROM categories"
  );

  res.render("items/edit", {
    item: itemResult.rows[0],
    categories: categoryResult.rows,
  });
};

exports.updateItem = async (req, res) => {

  const itemId = req.params.id;

  const {
    name,
    description,
    price,
    stock,
    brand,
    category_id,
  } = req.body;

  await pool.query(
    `
    UPDATE items
    SET
      name = $1,
      description = $2,
      price = $3,
      stock = $4,
      brand = $5,
      category_id = $6
    WHERE id = $7
    `,
    [
      name,
      description,
      price,
      stock,
      brand,
      category_id,
      itemId,
    ]
  );

  res.redirect("/items");
};

exports.deleteItem = async (req, res) => {

  const itemId = req.params.id;

  await pool.query(
    "DELETE FROM items WHERE id = $1",
    [itemId]
  );

  res.redirect("/items");
};