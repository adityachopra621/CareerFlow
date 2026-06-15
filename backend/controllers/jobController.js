const pool = require("../config/db");

const getJobs = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM jobs"
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

const createJob = async (req, res) => {
    try {
        const { company, role, status } = req.body;

        const result = await pool.query(
            `INSERT INTO jobs (company, role, status)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [company, role, status]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

module.exports = {
    getJobs,
    createJob,
};