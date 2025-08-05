import { useState } from "react";

export default function AddTask(props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (title.trim() === "" || description.trim() === "") {
      alert("Por favor, preencha todos os campos.");
      return;
    }
    console.log("handleSubmit", title, description);
    props.onAddTaskSubmit(title, description);
    setTitle("");
    setDescription("");
  }

  return (
    <div>
      <form
        className="flex flex-col space-y-4 p-6 bg-slate-200 rounded-md shadow"
        onSubmit={handleSubmit}
      >
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          className="border border-slate-300 outline-slate-400 px-4 py-2"
          placeholder="Digite o título da tarefa"
        />
        <input
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          type="text"
          className="border border-slate-300 outline-slate-400 px-4 py-2"
          placeholder="Digite a descrição da tarefa"
        />
        <button
          type="submit"
          className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
        >
          Adicionar
        </button>
      </form>
    </div>
  );
}
