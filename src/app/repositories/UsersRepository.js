import db from "../../database/index.js";

class UsersRepository {
  async findAll(orderBy = "ASC") {
    const direction = orderBy.toUpperCase() === "DESC" ? "DESC" : "ASC";
    const rows = await db.query(
      `SELECT * FROM users ORDER BY name ${direction}`,
    );
    return rows;
  }

  async createUser(name, email) {
    const [newUser] = await db.query(
      `
        INSERT INTO users (name, email) 
        VALUES ($1, $2)
        RETURNING *
      `,
      [name, email],
    );

    return newUser;
  }

  async updatedUser(name, email, id) {
    const [updatedUser] = await db.query(
      `
        UPDATE users 
        SET name = $1, email = $2
        WHERE id = $3
        RETURNING *
      `,
      [name, email, id],
    );

    return updatedUser;
  }

  async findUserByEmail(email) {
    const [user] = await db.query(
      `
        SELECT * FROM users WHERE email = $1
      `,
      [email],
    );

    return user;
  }

  async findUserById(id) {
    const [user] = await db.query(
      `
        SELECT * FROM users
        WHERE id = $1
      `,
      [id],
    );

    return user;
  }
}

export default new UsersRepository();
