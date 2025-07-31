import http from "http";
const users = [
  {
    id: 1,
    name: "Esha Raheem",
  },
];
//Middleware Logger
const logger = (req, res, next) => {
  console.log(req.method);
  next();
};
// Route handlers
const getUserHandler = (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.write(JSON.stringify(users));
  res.end();
};
//Getting Body of Post
let body = '';
const userHandler = (req, res) => {
  // Listening for event called data
  req.on('data', (chunk) => {
    body += chunk.toString(); // COnvert Buffer to string // Necessary in raw nodejs // Data conmes in buffer 
  });
  req.on('end', () => {
    const newUser = JSON.parse(body);
    users.push(newUser);
    res.statusCode = 201;
    res.write(JSON.stringify(newUser));
    res.end();
  });
};
const getUserByIdHandler = (req, res) => {
  const id = req.url.split("/")[3];
  if (users.find((userFind) => userFind.id === parseInt(id))) {
    const user = users.find((user) => user.id === parseInt(id));
    res.setHeader("Content-Type", "application/json");
    res.write(JSON.stringify(user));
    res.end();
  } else {
    res.setHeader("Content-Type", "application/json");
    res.write("User Not Found");
    res.end();
  }
};
const notFoundPage = (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.end("Hello");
};
const server = http.createServer((req, res) => {
  logger(req, res, () => {
    if (req.url === "/api/users" && req.method === "GET") {
      getUserHandler(req, res);
    } else if (req.url.match(/\/api\/users\/([0-9]+)/)) {
      getUserByIdHandler(req, res);
    } else if (req.url === "/api/users" && req.method === "POST") {
      userHandler(req,res);
    } else {
      notFoundPage(req, res);
    }
  });
});
server.listen(4000, console.log("Server running on port 4000"));
