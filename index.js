import { createServer } from "http";
import fs from "fs";
import { resolve, extname } from "path";

const mimeTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
};

const fileMiddleWare = (req, res, next) => {
  if (req.url === "/") req.url = "/index.html";
  const filePath = resolve("public" + req.url);
  const ext = extname(filePath);
  fs.promises
    .access(filePath)
    .then(() => {
      res.writeHead(200, {
        "content-type": mimeTypes[ext],
      });
      fs.createReadStream(filePath).pipe(res);
    })
    .catch(() => {
      next();
    });
};

const server = createServer((req, res) => {
    fileMiddleWare(req, res, () => {
        switch (req.url) {
          case "/hello":
            res.writeHead(200, {
              "content-type": "text/plain",
            });
            res.end("hello");
            break;
          case "/by":
            res.writeHead(200, {
              "content-type": "application/json",
            });
            res.end(
              JSON.stringify({
                by: "by",
              })
            );
            break;
          default:
            res.writeHead(404, {
              "content-type": "text/plain",
            });
            res.end("404 Data not found");
        }
    })
});

server.listen(3001)
