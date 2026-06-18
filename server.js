const http = require("http");
const routeHandler = require("./route")
const server = http.createServer(routeHandler);

server.listen(3000, () => {
  console.log("server connected");
});