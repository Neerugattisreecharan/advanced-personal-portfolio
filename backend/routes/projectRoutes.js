
const express = require("express");
const router = express.Router();

const Project = require("../models/Project");

// GET all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      projects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
      error: error.message
    });
  }
});

// POST a new project
router.post("/", async (req, res) => {
  try {
    const { title, description, techStack, githubLink, liveLink } = req.body;

    const newProject = new Project({
      title,
      description,
      techStack,
      githubLink,
      liveLink
    });

    const savedProject = await newProject.save();

    res.status(201).json({
      success: true,
      message: "Project added successfully",
      project: savedProject
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to add project",
      error: error.message
    });
  }
});

module.exports = router;
