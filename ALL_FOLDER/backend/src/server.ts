import app from "@/app";
import DBConnect from "@/config/database";
DBConnect();
app.listen(process.env.PORT);
