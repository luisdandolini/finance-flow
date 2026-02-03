import CategoriesRepository from "../repositories/CategoriesRepository.js";

class CategoryController {
  async index(request, response) {
    const categories = await CategoriesRepository.findAll();

    response.status(200).json(categories);
  }

  async store(request, response) {
    const { name } = request.body;

    if (!name) {
      return response.status(400).json({ error: "Name is mandatory" });
    }

    const category = await CategoriesRepository.create(name);

    response.json(category);
  }

  async delete(request, response) {
    const { id } = request.params;

    if (!id) {
      return response.status(400).json({ error: "Id is mandatory" });
    }

    const categoryExists = await CategoriesRepository.findById(id);

    if (!categoryExists) {
      return response.status(400).json({ error: "Category is not exist" });
    }

    await CategoriesRepository.deleteCategoryById(id);

    response.json({ message: "Category delete with success" });
  }
}

export default new CategoryController();
