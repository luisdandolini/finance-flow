import express, { json } from "express";
import routes from "./routes/index.js";
import errorHandler from "./app/middlewares/errorHandler.js";

const app = express();
const port = 3000;

app.use(json());
app.use(routes);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Start app on http://localhost:${port}`);
});
