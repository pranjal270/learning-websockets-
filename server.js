import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080})

//event handler

wss.on("connection", (socket)=>{
    console.log("connected to wss")

    setInterval(()=>{
        socket.send("The current solana price is:" + Math.random())
    }, 500)

    socket.on("message", (e)=>{
        console.log(e.toString())
    })

})