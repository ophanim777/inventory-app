const pool = require("../db/pool");

exports.getAllCategories = async (req, res) => {
  const result = await pool.query("SELECT * FROM categories");

  res.render("categories/index", {
    categories: result.rows,
  });
};

exports.createCategoryForm = (req, res) => {
  res.render("categories/form");
};

exports.createCategory = async (req, res) => {
  const { name, description } = req.body;

  await pool.query(
    "INSERT INTO categories(name, description) VALUES($1, $2)",
    [name, description]
  );

  res.redirect("/categories");
};

exports.updateCategoryForm = async (req, res) => {

  const categoryId = req.params.id;

  const result = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [categoryId]
  );

  res.render("categories/edit", {
    category: result.rows[0],
  });
};