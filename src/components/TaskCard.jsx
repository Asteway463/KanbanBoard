import { useDraggable } from "@dnd-kit/core";

export default function TaskCard({ task, columnId, onDeleteTask }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="task-card"
    >
      <span>{task.text}</span>
      <button
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation();
          onDeleteTask(columnId, task.id);
        }}
      >
        &times;
      </button>
    </div>
  );
}