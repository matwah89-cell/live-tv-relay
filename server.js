
const express = require("express");
const session = require("express-session");
const helmet = require("helmet");

const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(session({
  secret: process.env.ADMIN_PASSWORD,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: true,
    sameSite: "lax"
  }
}));

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    service: "Live TV Player"
  });
});

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Live TV</title>
      <style>
        body {
          background: #111;
          color: white;
          font-family: Arial;
          text-align: center;
          padding: 25px;
        }
        video {
          width: 100%;
          max-width: 900px;
          background: black;
        }
      </style>
    </head>
    <body>
      <h2>LIVE TV</h2>
      <video controls playsinline></video>
      <p>Player ready</p>
      <a href="/admin" style="color:#aaa">Admin</a>
    </body>
    </html>
  `);
});

app.listen(process.env.PORT || 3000, "0.0.0.0");
