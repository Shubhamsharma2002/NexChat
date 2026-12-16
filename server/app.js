import express from 'express';
import cors from'cors';
import cookieParser from 'cookie-parser';



const server = express();




server.use(cors({
    origin:process.env.CORS_ORIGIN,
    Credential:true
}));



server.use(express.json());
server.use(express.urlencoded());
server.use(cookieParser());
export  {server};