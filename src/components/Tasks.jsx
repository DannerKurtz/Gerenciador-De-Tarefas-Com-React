import { ChevronRightIcon, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Tasks(props) {
  const navigate = useNavigate();

  function onSeeDataClick(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/task?${query.toString()}`);
  }
  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {props.tasks.map((task) => (
        <li className="flex gap-2" key={task.id}>
          <button
            onClick={() => props.onTaskClick(task.id)}
            type="button"
            className={`w-full bg-slate-400 text-white p-2 rounded-md text-left ${!task.completed && `line-through`}`}
          >
            {task.title}
          </button>

          <button
            onClick={() => onSeeDataClick(task)}
            className="bg-slate-400 p-2 rounded-md text-white"
            type="button"
          >
            <ChevronRightIcon />
          </button>
          <button
            onClick={() => props.onTaskDelete(task.id)}
            className="bg-slate-400 p-2 rounded-md text-white"
            type="button"
          >
            <Trash />
          </button>
        </li>
      ))}
    </ul>
  );
}
