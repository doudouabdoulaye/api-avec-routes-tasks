const express = require("express");
const router = express.Router();


// Stockage en mémoire pour les tâches
let tasks = [
  { id: 1, title: "Apprendre Express", done: false },
  { id: 2, title: "Faire les devoirs", done: true }
];


// DELETE /tasks/:id - Supprimer une tâche
router.delete("/:id", (req, res) => {
  const taskId = parseInt(req.params.id);

  // Cherche la tâche
  const index = tasks.findIndex((task) => task.id === taskId);

  if (index === -1) {
    return res.status(404).json({ error: "Tâche non trouvée" });
  }

  // Supprime la tâche
  const deletedTask = tasks.splice(index, 1);
  res.json(deletedTask[0]);
});


// GET /tasks - Lister toutes les tâches
router.get("/", (req, res) => {
  res.json(tasks);
});

// POST /tasks - Ajouter une tâche
router.post("/", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Le champ 'title' est requis." });
  }

  const newTask = {
    id: tasks.length + 1,
    title,
    done: false
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

module.exports = router;
