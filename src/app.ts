import express, {  Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';





const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.json());
app.use(cors({ origin: ["https://ridex-wheat.vercel.app","http://localhost:5173"], credentials: true }));


app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
       message:"api is working....."
    })
})









export default app;