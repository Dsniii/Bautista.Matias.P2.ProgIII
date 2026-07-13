import express from "express";
import environments from "./src/api/config/environments.js";
import cors from "cors";
import { loggerURL } from "./src/api/middlewares/middlewares.js";
import { authRoutes, productRoutes, userRoutes, viewRoutes } from "./src/api/routes/index.js";
import { join, __dirname } from "./src/api/utils/index.js";
import session from "express-session";
import salesRoutes from "./src/api/routes/sales.routes.js";

console.log(salesRoutes);
const { port, session_key } = environments;
const app = express();
const PORT = port;

app.set("view engine", "ejs");
app.set("views", join(__dirname, "src/views"));

app.use(cors());
app.use(loggerURL);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(join(__dirname, "src/public")));
app.use(
  session({
    secret: session_key || "secret-key",
    resave: false,
    saveUninitialized: true
  })
);

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/dashboard", viewRoutes);
app.use("/login", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/sales", salesRoutes);


app.get("/", (req, res) => {
  res.send("Hola mundo");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
