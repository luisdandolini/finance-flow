import db from "../../database/index.js";

class ExpensesRepository {
  async findAll(orderBy = "ASC") {
    const direction = orderBy.toUpperCase() === "DESC" ? "DESC" : "ASC";

    const rows = await db.query(
      `SELECT * FROM expenses ORDER BY date ${direction}`,
    );

    return rows;
  }

  async create(name, value, date, category_id, user_id) {
    const [expense] = await db.query(
      `
      INSERT INTO expenses (name, value, date, category_id, user_id)
      VALUES ($1, $2, COALESCE($3, CURRENT_DATE), $4, $5)
      RETURNING *
    `,
      [name, value, date, category_id, user_id],
    );

    return expense;
  }

  async deleteExpense(id) {
    const expense = await db.query(
      `
        DELETE FROM expenses
        WHERE id = $1 
      `,
      [id],
    );

    return expense;
  }

  async expenseById(id) {
    const [expense] = await db.query(
      `
        SELECT * FROM expenses
        WHERE id = $1
      `,
      [id],
    );

    return [expense];
  }
}

export default new ExpensesRepository();
