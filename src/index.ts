import express from "express";
import animalRoutes from "./routes/animalRoutes";
import tutorRoutes from "./routes/tutorRoutes";

const app = express();
app.use(express.json());

app.use("/animal", animalRoutes);
app.use("/tutor", tutorRoutes);

app.listen(3000, () => {
    console.dir("Servidor rodando...");
});