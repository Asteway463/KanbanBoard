import { useState } from "react";
import { DndContext, closestCorners } from "@dnd-kit/core";
import AddTask from "./components/AddTask";
import Column from "./components/Column";
import "./App.css";

export default function App() {
  const [columns, setColumns] = useState({
    todo: [],
    progress: [],
    done: [],
  });

  const [taskText, setTaskText] = useState("");
  const [targetColumn, setTargetColumn] = useState("todo");

  const handleAddTask = () => {
    if (!taskText.trim()) return;

    const newTask = {
      id: Date.now(),
      text: taskText,
    };

    setColumns((prev) => ({
      ...prev,
      [targetColumn]: [...prev[targetColumn], newTask],
    }));

    setTaskText("");
  };

  const handleDeleteTask = (columnName, taskId) => {
    setColumns((prev) => ({
      ...prev,
      [columnName]: prev[columnName].filter((task) => task.id !== taskId),
    }));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // Find which column the task currently belongs to
    let sourceColumn = null;
    let targetColumnKey = null;

    Object.keys(columns).forEach((colKey) => {
      if (columns[colKey].some((task) => task.id === activeId)) {
        sourceColumn = colKey;
      }
    });

    // If 'over.id' is a column itself (e.g., "todo", "progress", "done")
    if (columns[overId]) {
      targetColumnKey = overId;
    } else {
      // If dropped over another task, find which column that task is in
      Object.keys(columns).forEach((colKey) => {
        if (columns[colKey].some((task) => task.id === overId)) {
          targetColumnKey = colKey;
        }
      });
    }

    if (!sourceColumn || !targetColumnKey) return;

    if (sourceColumn === targetColumnKey) return;

    const taskToMove = columns[sourceColumn].find((task) => task.id === activeId);
    if (!taskToMove) return;

    setColumns((prev) => ({
      ...prev,
      [sourceColumn]: prev[sourceColumn].filter((task) => task.id !== activeId),
      [targetColumnKey]: [...prev[targetColumnKey], taskToMove],
    }));
  };

  return (
    <div className="app">
      <h1>My React Kanban Board</h1>

      <AddTask
        taskText={taskText}
        setTaskText={setTaskText}
        targetColumn={targetColumn}
        setTargetColumn={setTargetColumn}
        onAddTask={handleAddTask}
      />

      <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="board">
          <Column id="todo" title="To Do" tasks={columns.todo} onDeleteTask={handleDeleteTask} />
          <Column id="progress" title="In Progress" tasks={columns.progress} onDeleteTask={handleDeleteTask} />
          <Column id="done" title="Done" tasks={columns.done} onDeleteTask={handleDeleteTask} />
        </div>
      </DndContext>

      <footer>By Asteway Teshome</footer>
    </div>
  );
}