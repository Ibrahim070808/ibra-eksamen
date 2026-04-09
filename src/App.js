import React, { useState, useEffect } from "react";

import TaskInput from "./components/taskinput";

import TaskFilters from "./components/taskfilters";

import TaskList from "./components/tasklist";

import "./App.css";
 
function App() {

  const [tasks, setTasks] = useState(() => {

    const saved = localStorage.getItem("tasks");

    return saved ? JSON.parse(saved) : [];

  });
 
  const [taskInput, setTaskInput] = useState("");

  const [dateInput, setDateInput] = useState("");

  const [searchQuery, setSearchQuery] = useState("");

  const [currentFilter, setCurrentFilter] = useState("all");
 
  useEffect(() => {

    localStorage.setItem("tasks", JSON.stringify(tasks));

  }, [tasks]);
 
  const addTask = () => {

    if (taskInput === "") {

      alert("Du må skrive en oppgave!");

      return;

    }

    const newTask = {

      id: Date.now(),

      text: taskInput,

      date: dateInput,

      completed: false,

    };

    setTasks([...tasks, newTask]);

    setTaskInput("");

    setDateInput("");

  };
 
  const deleteTask = (id) => {

    setTasks(tasks.filter((t) => t.id !== id));

  };
 
  const toggleComplete = (id) => {

    setTasks(

      tasks.map((t) =>

        t.id === id ? { ...t, completed: !t.completed } : t

      )

    );

  };
 
  // NY FUNKSJON: Denne endrer teksten på en oppgave

  const editTask = (id, newText) => {

    setTasks(

      tasks.map((t) => (t.id === id ? { ...t, text: newText } : t))

    );

  };
 
  const filteredTasks = tasks.filter((task) => {

    const matchesSearch = task.text

      .toLowerCase()

      .includes(searchQuery.toLowerCase());
 
    if (currentFilter === "completed") return matchesSearch && task.completed;

    if (currentFilter === "active") return matchesSearch && !task.completed;

    return matchesSearch;

  });
 
  return (
<div className="container">
<h1>Oppgaveplanlegger</h1>
<p>Oppgaver: {tasks.length}</p>
 
      <TaskInput

        taskInput={taskInput}

        dateInput={dateInput}

        setTaskInput={setTaskInput}

        setDateInput={setDateInput}

        addTask={addTask}

      />
 
      <TaskFilters

        currentFilter={currentFilter}

        setCurrentFilter={setCurrentFilter}

        searchQuery={searchQuery}

        setSearchQuery={setSearchQuery}

      />
 
      <TaskList

        tasks={filteredTasks}

        toggleComplete={toggleComplete}

        deleteTask={deleteTask}

        onEdit={editTask} 

      />
</div>

  );

}
 
export default App;
 