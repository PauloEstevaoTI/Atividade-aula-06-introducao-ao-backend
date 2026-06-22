import express from "express";
import authRoutes from "./routes/auth.route.js";
import orderRoutes from "./routes/orders.route.js";
import { productRouter } from "./routes/products.route.js";
import categoriesRoutes from "./routes/category.route.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { loggerMiddleware } from "./middlewares/logger.middleware.js";

const app = express();
app.use(express.json());
app.use(loggerMiddleware);
const port = 3001;

app.use("/auth", authRoutes);
app.use("/orders", orderRoutes);
app.use("/products", productRouter);
app.use("/category", categoriesRoutes);

app.use(errorMiddleware);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
