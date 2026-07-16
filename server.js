import app from "./src/app.js";
import { connectDB } from "./src/db/connectDb.db.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT , () => {
    connectDB()
    console.log(`Server running on Port ${PORT}`)
})