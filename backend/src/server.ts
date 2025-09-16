import app from "./app.js";
import DBConnect from "./config/db.js";
DBConnect();
app.listen(process.env.PORT);
