// state.js
import { Project, Subtask } from "./model.js";

let projects = [];
const completedTasks = [];


function getStarredTasks() {
    const starredTasks = [];

    for (let proj = 0; proj < projects.length; proj++) {
        const tasks = projects[proj].retStarredTasks();
        starredTasks.push(...tasks);
    }

    return starredTasks;

}

function clearStarredTasks() {
    starredTasks = [];
}

function getProjectsCount() {
    return projects.length;
}

function createProject(title) {
    projects.push(new Project(title));
}

function deleteProject(id) {
    const idx = projects.findIndex(p => p.id === id);
    const updatedProjects = projects.toSpliced(idx, 1);
    projects = updatedProjects;
}


function promptForTitle() {
    return prompt("Title: ");
}

export { getProjectsCount, createProject, deleteProject, promptForTitle, getStarredTasks, clearStarredTasks, projects, completedTasks };


