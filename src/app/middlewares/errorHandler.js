export default (error, request, response, next) => {
  if (error.code === "22P02") {
    return response.status(400).json({ message: "Invalid ID format" });
  }

  console.error(error);
  response.status(500).json({ message: "Internal server error" });
};
