import express from "express";

import usersRoute from "./users/route/usersRoute.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "API is running",
    routes: ["/health", "/api/users"],
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/users", usersRoute);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;
