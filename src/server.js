const { createServer } = require("./app");

const port = Number(process.env.PORT || 3000);
const server = createServer();

server.listen(port, () => {
  console.log(`Aplicacion escuchando en http://localhost:${port}`);
});
