const http = require("http");

const HOST = process.env.APP_HOST || "127.0.0.1";
const MESSAGE = process.env.APP_MESSAGE || "not set";

http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`envapp message=${MESSAGE}\n`);
}).listen(8080, HOST, () => console.log(`envapp listening on ${HOST}:8080`));
