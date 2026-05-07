import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import orderRoutes from "./routes/orders.route.js";
import productRoutes from "./routes/products.route.js";
import categoriesRoutes from "./routes/category.route.js";

const app = express();
app.use(express.json());
const port = 3001;

app.use((req: Request, res: Response, next: NextFunction) => {
  const now = new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
  });

  console.log(`DATA: [${now}] - METHOD: ${req.method} - URL: ${req.url}`);

  next();
});

app.use("/orders", orderRoutes);
app.use("/products", productRoutes);
app.use("/category", categoriesRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
