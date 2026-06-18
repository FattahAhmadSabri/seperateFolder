const fs = require("fs")
const routeHandler =(req, res) => {
  if (req.url === "/") {
    fs.readFile("formValue.txt", "utf8", (err, data) => {
      const value = err ? "" : data;

      res.setHeader("Content-Type", "text/html");
      res.end(`
        <h1>${value}</h1>

        <form action="/submit" method="POST">
          <label>Name:</label>
          <input type="text" name="username">
          <button type="submit">Add</button>
        </form>
      `);
    });
  }

  else if (req.url === "/submit" && req.method === "POST") {
    let body = [];

    req.on("data", (chunk) => {
      body.push(chunk);
    });

    req.on("end", () => {
      const formData = Buffer.concat(body).toString();
      const formValue = formData.split("=")[1];

      fs.writeFile("formValue.txt", formValue, (err) => {
        res.statusCode = 302;
        res.setHeader("Location", "/");
        res.end();
      });
    });
  }
}

module.exports = routeHandler