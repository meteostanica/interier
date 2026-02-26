import Meteostanica from "../utils/meteostanica";

const socket = new WebSocket(`${process.env.BACKEND_URL}/ws/sendData/${process.env.BACKEND_WEBSOCKET_KEY}`);

setInterval(() => {
    const data = Meteostanica.getData()[0]
    socket.send(JSON.stringify(data))

    console.log(`indoor: ${data.indoorTemp}, outdoor: ${data.outdoorConnected} - ${data.outdoorTemp}°C`)
}, process.env.DATA_POST_INTERVAL * 1000)