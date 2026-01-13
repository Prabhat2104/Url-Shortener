import express from "express";
import 'dotenv/config';
import { connectdb } from "./utils/db.js"
import userRouter from "./routes/userRouter.js"
import URL from "./models/url.model.js"




const app = express();

await connectdb();

app.use(express.json({ limit: "4mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1/user", userRouter);

const port = process.env.PORT || 3000;

app.get('/api/v1/status', (req, res) => {
    res.send("Server is live")
});

app.get("/:id", async (req, res) => {
    try {
        const url = await URL.findOne({ shortUrl: req.params.id });
        if (!url) return res.json({ success: false, message: "URL not found" })
        res.redirect(url.longUrl);
    } catch (error) {
        console.error("Error while redirecting: ", error)
    }
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})