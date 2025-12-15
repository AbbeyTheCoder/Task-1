const http = require("http");
const fs = require("fs");
const ejs = require("ejs");
const path = require("path");

const PORT = process.env.PORT || 7000;

const server = http.createServer((req, res) => {
  // Dynamic data passed to the EJS template in `index.ejs`
  const data = {
    title: "ECX Task 1",
    message: "Abbey Says Hi",
    device: req["headers"]["user-agent"],
    time: new Date().toLocaleTimeString(),
    hour: new Date().getHours(),
    day: new Date(),
  };

  // STYLESHEET
  if (req.url === "/style.css") {
    //  stylesheet path
    styleSheetPath = path.join(__dirname, "Public", "style.css");

    fs.readFile(styleSheetPath, "utf8", (err, cssContent) => {
      if (err) {
        res.writeHead(500, "Something Went Wrong At the Server");
        return;
      }

      res.writeHead(200, { "Content-Type": "text/css" });
      res.end(cssContent);
    });
  } else {
    //  MAINPAGE
    templatePath = path.join(__dirname, "Views", "index.ejs");

    fs.readFile(templatePath, "utf8", (err, templateContent) => {
      if (err) {
        res.statusCode = 500;
        res.end("Something Went Wrong At the Server");
        return;
      }

      templateHtml = ejs.render(templateContent, data);
      res.writeHead(200, { "content-type": "text/html" });
      res.end(templateHtml);
    });
  }
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
