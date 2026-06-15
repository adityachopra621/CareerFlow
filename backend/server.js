const express = require("express");
require("./config/db");

const jobRoutes = require("./routes/jobRoutes");

const app = express();

app.use(express.json());

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("CareerFlow Backend Running");
});

app.use("/jobs", jobRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});