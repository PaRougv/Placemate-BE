import app from "./src/app.js";
import { connectDB } from "./src/db/connectDb.db.js";

app.listen(process.env.PORT , () => {
    connectDB()
    console.log(`Server running on Port ${process.env.PORT}`)
})