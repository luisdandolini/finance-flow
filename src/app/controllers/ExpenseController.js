import ExpensesRepository from "../repositories/ExpensesRepository.js";
import UsersRepository from "../repositories/UsersRepository.js";

class ExpenseController {
  async index(request, response) {
    const { orderBy } = request.query;

    const expenses = await ExpensesRepository.findAll(orderBy);

    response.json(expenses);
  }

  async create(request, response) {
    const { user_id } = request.params;
    const { name, value, date, category_id } = request.body;

    const userExistsById = await UsersRepository.findUserById(user_id);

    if (!userExistsById) {
      return response.status(400).json({ message: "User is not exist" });
    }

    if (!name) {
      return response.status(400).json({ message: "Name is mandatory" });
    }

    if (!value) {
      return response.status(400).json({ message: "Value is mandatory" });
    }

    if (!category_id) {
      return response.status(400).json({ message: "category_id is mandatory" });
    }

    const expense = await ExpensesRepository.create(
      name,
      value,
      date,
      category_id,
      user_id,
    );

    response.status(201).json(expense);
  }

  async delete(request, response) {
    const { id } = request.params;

    if (!id) {
      return response.status(400).json({ message: "Id is mandatory" });
    }

    const idIsExisting = await ExpensesRepository.expenseById(id);

    if (!idIsExisting) {
      return response.status(404).json({ message: "Id is not exist" });
    }

    await ExpensesRepository.deleteExpense(id);

    response.sendStatus(204);
  }
}

export default new ExpenseController();
