function TaskInput({ taskInput, dateInput, setTaskInput, setDateInput, addTask }) {
  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Skriv inn oppgave"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
      />

      <input
        type="date"
        value={dateInput}
        onChange={(e) => setDateInput(e.target.value)}
      />

      <button onClick={addTask}>Legg til</button>
    </div>
  );
}

export default TaskInput;
