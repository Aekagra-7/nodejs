const fs = require("fs");
const http = require("http");
const url = require("url");
const replaceTemplate = require("./modules/replaceTempalte");

// const path = String.raw`C:\Users\intru\OneDrive\Desktop\WebDeveloper\NodeJs\Node Jonas S\complete-node-bootcamp-master\complete-node-bootcamp-master\1-node-farm\starter\txt\input.txt`;

// const inText = fs.readFileSync(path, "utf-8");
// const outText = `This is what we know about avocade: ${inText}\n created on ${Date.now()}`;
// fs.writeFileSync("./output.txt", outText);
// console.log(inText);
// const dirPath = String.raw`C:\Users\intru\OneDrive\Desktop\WebDeveloper\NodeJs\Node Jonas S\complete-node-bootcamp-master\complete-node-bootcamp-master\1-node-farm\starter\txt`;
// const readPath = `${dirPath}\\start.txt`;
// fs.readFile(readPath, "utf-8", (err, data1) => {
//   const file = `${dirPath}\\${data1}.txt`;
//   // console.log(file);
//   fs.readFile(file, "utf-8", (err, data2) => {
//     const outFile = `./output.txt`;
//     fs.writeFile(outFile, data2, (err) => {
//       if (err) {
//         console.log(err);
//       }
//     });
//   });
// });
// console.log("This is added after read-this.txt file");
/////////////////////////////////////////////////////////////////////////////////
//SERVER

const tempOverview = fs.readFileSync(
  `${__dirname}/templates/overview.html`,
  "utf-8"
);
const tempCard = fs.readFileSync(`${__dirname}/templates/card.html`, "utf-8");
const tempProduct = fs.readFileSync(
  `${__dirname}/templates/product.html`,
  "utf-8"
);
const data = fs.readFileSync(`${__dirname}/data.json`, "utf-8");
const dataObj = JSON.parse(data);
const server = http.createServer((req, res) => {
  // console.log(req.url);
  const { query, pathname } = url.parse(req.url, true);
  // const pathname = req.url;
  //OVERVIEW
  if (pathname === "/" || pathname === "/overview") {
    res.writeHead(200, { "Content-type": "text/html" });
    const cardsHtml = dataObj
      .map((el) => replaceTemplate(tempCard, el))
      .join("");
    // console.log(cardsHtml);
    const output = tempOverview.replace("{%PRODUCT_CARDS%}", cardsHtml);
    res.end(output);
  }
  //PRODUCT
  else if (pathname === "/product") {
    // console.log(query);
    const product = dataObj[query.id];
    const output = replaceTemplate(tempProduct, product);
    res.end(output);
  }
  //API
  else if (pathname === "/api") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(data);
  }
  //ERROR
  else {
    res.writeHead(404);
    res.end("Page not found");
  }
});
server.listen(8000, "127.0.0.1", () => {
  console.log("Listening to requests on port 3000 ");
});
