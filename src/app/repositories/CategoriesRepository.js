import db from "../../database/index.js";

class CategoriesRepository {
  async findAll() {
    const categories = await db.query(
      `
        SELECT * FROM categories
      `,
    );

    return categories;
  }

  async create(name) {
    const [category] = await db.query(
      `
      INSERT INTO categories(name)
      VALUES($1)
      RETURNING *
      `,
      [name],
    );

    return category;
  }

  async deleteCategoryById(id) {
    const category = await db.query(
      `
        DELETE FROM categories
        WHERE id = $1
      `,
      [id],
    );

    return category;
  }

  async findById(id) {
    const category = await db.query(
      `
        SELECT * FROM categories
        WHERE id = $1
      `,
      [id],
    );

    return category;
  }
}

export default new CategoriesRepository();
