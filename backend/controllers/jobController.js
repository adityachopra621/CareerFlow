const pool = require("../config/db");

// 1. Fetch ONLY the jobs belonging to the logged-in user
const getJobs = async (req, res) => {
    try {
        const userId = req.user.id; // Automatically provided by your checkAuth middleware!

        const result = await pool.query(
            "SELECT * FROM jobs WHERE user_id = $1 ORDER BY id",
            [userId]
        );

        res.status(200).json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

// 2. Insert the job AND save the logged-in user's ID with it
const createJob = async (req, res) => {
    try {
        const { company, role, status } = req.body;
        const userId = req.user.id; // Automatically provided by your checkAuth middleware!

        const result = await pool.query(
            `INSERT INTO jobs (company, role, status, user_id)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [company, role, status, userId] // Added userId here
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

// deleteJob and updateJobStatus stay exactly the same as you wrote them!
const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM jobs WHERE id = $1", [id]);
        res.status(200).json({ message: "Job deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const updateJobStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const result = await pool.query(
            `UPDATE jobs SET status = $1 WHERE id = $2 RETURNING *`,
            [status, id]
        );
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = { getJobs, createJob, deleteJob, updateJobStatus };