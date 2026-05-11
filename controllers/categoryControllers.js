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

exports.updateCategory = async (req, res) => {

  const categoryId = req.params.id;

  const { name, description } = req.body;

  await pool.query(
    `
    UPDATE categories
    SET
      name = $1,
      description = $2
    WHERE id = $3
    `,
    [name, description, categoryId]
  );

  res.redirect("/categories");
};

exports.deleteCategory = async (req, res) => {

  const categoryId = req.params.id;

  await pool.query(
    "DELETE FROM categories WHERE id = $1",
    [categoryId]
  );

  res.redirect("/categories");
};