import UsersRepository from "../repositories/UsersRepository.js";

class UserController {
  async index(request, response) {
    const { orderBy } = request.query;
    const users = await UsersRepository.findAll(orderBy);
    response.json(users);
  }

  async create(request, response) {
    const { name, email } = request.body;

    if (!name) {
      return response.json({ message: "Name is required!" });
    }

    if (!email) {
      return response.json({ message: "Email is required" });
    }

    const userExists = await UsersRepository.findUserByEmail(email);

    if (userExists) {
      return response.status(400).json({ message: "Email already in use!" });
    }

    const user = await UsersRepository.createUser(name, email);

    response.status(201).json(user);
  }

  async updated(request, response) {
    const { id } = request.params;
    const { name, email } = request.body;

    if (!name) {
      return response.json({ message: "Name is required!" });
    }

    if (!email) {
      return response.json({ message: "Email is required" });
    }

    const userExistsById = await UsersRepository.findUserById(id);

    if (!userExistsById) {
      return response.status(400).json({ message: "User is not exist" });
    }

    const emailInUse = await UsersRepository.findUserByEmail(email);

    if (emailInUse && emailInUse.id !== id) {
      return response.status(400).json({ message: "Email already in use!" });
    }

    const updatedUser = await UsersRepository.updatedUser(name, email, id);

    response.status(200).json(updatedUser);
  }

  async indexId(request, response) {
    const { id } = request.params;

    const user = await UsersRepository.findUserById(id);

    if (!user) {
      return response.status(404).json({ message: "User not found" });
    }

    response.status(200).json(user);
  }
}

export default new UserController();
