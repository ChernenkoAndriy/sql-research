import "reflect-metadata";
import express, { Request, Response } from "express";
import cors from "cors";
import { AppDataSource, pgPool } from "./config/database.js";
import {ResearchPaper} from "./entities/ResearchPaper.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
}));
app.use(express.json());

async function startServer() {
    try {
        await AppDataSource.initialize();
        console.log("✅ TypeORM connected to PostgreSQL");

        const client = await pgPool.connect();
        console.log("✅ Raw PG Pool connected");
        client.release();

        app.listen(PORT, () => {
            console.log(`🚀 Research Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("❌ Error during startup:", error);
    }
}

app.get("/api/v1/vulnerable/search", async (req: Request, res: Response) => {
    const { title } = req.query;

    // ГРУБА ПОМИЛКА: Вставляємо ввід користувача прямо в SQL
    const sql = `SELECT * FROM research_papers WHERE title = '${title}' AND is_private = false`;

    console.log("Executing (V1):", sql);

    try {
        const result = await pgPool.query(sql);
        res.json(result.rows);
    } catch (err: any) {
        res.status(500).json({ error: "SQL Error", details: err.message });
    }
});

app.get("/api/v2/medium/search", async (req: Request, res: Response) => {
    let { author, sortBy } = req.query;

    const sanitizedAuthor = String(author || "").replace(/'/g, "");

    const sql = `SELECT * FROM research_papers WHERE author = '${sanitizedAuthor}' ORDER BY ${sortBy || 'id'}`;

    console.log("Executing (V2):", sql);

    try {
        const result = await pgPool.query(sql);
        res.json(result.rows);
    } catch (err: any) {
        res.status(500).json({ error: "SQL Error" });
    }
});


app.get("/api/v3/secure/papers/:id", async (req: Request, res: Response) => {
    try {
        const paperRepository = AppDataSource.getRepository(ResearchPaper);

        const paper = await paperRepository.findOne({
            where: {
                id: parseInt(req.params.id),
                isPrivate: false
            }
        });

        if (!paper) return res.status(404).json({ message: "Not found" });
        res.json(paper);
    } catch (err) {
        res.status(500).json({ error: "Internal Server Error" });
    }
});

startServer();