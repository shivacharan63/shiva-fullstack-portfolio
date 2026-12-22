const dotenv = require("dotenv");
const mongoose = require("mongoose");
const Project = require("./models/Project");

dotenv.config();

const addProject = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected!");

        // Check whether project already exists
        const existingProject = await Project.findOne({
            title: "Personal Portfolio Website"
        });

        if (existingProject) {
            console.log("Project already exists!");
        } else {
            const project = new Project({
                title: "Personal Portfolio Website",
                description: "A full-stack personal portfolio showcasing my education, technical skills, projects and contact information.",
                technologies: [
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "Node.js",
                    "Express.js",
                    "MongoDB"
                ],
                githubLink: ""
            });

            await project.save();

            console.log("Portfolio project added successfully!");
        }

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

addProject();