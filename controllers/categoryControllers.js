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