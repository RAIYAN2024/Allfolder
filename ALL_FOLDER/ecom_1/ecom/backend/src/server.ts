import app from "@/app";
import { DBConnect } from "@/config/db";
DBConnect();

app.listen(process.env.PORT);
