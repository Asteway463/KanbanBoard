export default function AddTask({
  taskText,
  setTaskText,
  targetColumn,
  setTargetColumn,
  onAddTask,
}) {
  return (
    <div className="input-box">
      <input
        type="text"
        value={taskText}
        placeholder="Add new task..."
        onChange={(e) => setTaskText(e.target.value)}
      />

      <select
        value={targetColumn}
        onChange={(e) => setTargetColumn(e.target.value)}
      >
        <option value="todo">To Do</option>
        <option value="progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <button onClick={onAddTask}>Add Task</button>
    </div>
  );
}