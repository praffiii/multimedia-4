const app = require("./src/app");
const { getPort } = require("./src/config/env");

const PORT = getPort();

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;
