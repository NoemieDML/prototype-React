import { useState } from "react";
import "./App.css";

function Titre() {
  return <h1> Ma CheckList </h1>;
}

function Paragraphe({ string }) {
  return <p> {string} </p>;
}

function TodoList() {
  const [txt, setTxt] = useState("");
  const [tasks, setTasks] = useState([]); // pour la liste des tâches
  const submit = (e) => {
    e.preventDefault(); // évite de recharger la page
    if (txt.trim() !== "") {
      // vérifie que l'input est pas vide
      setTasks([...tasks, txt]); //ajoute une tache
      setTxt(""); //vide l'input
    }
  };

  // Fonction pour basculer le statut terminé
  const toggleDone = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  return (
    <form onSubmit={submit}>
      <label htmlFor="task">Tâche</label>
      <input id="task" value={txt} onChange={(e) => setTxt(e.target.value)} />
      <p> Tache à ajouter : {txt} </p>
      <button type="submit">Ajouter</button>
      <br />
      <br />

      <button
        type="button" // pas "reset", sinon ça peut interférer avec le formulaire
        onClick={() => {
          setTxt(""); // vide le champ texte
          setTasks([]); // vide la liste des tâches
        }}
      >
        Reset
      </button>

      <h2>Liste des tâches</h2>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleDone(index)}
            />
            {t}
          </li>
        ))}{" "}
      </ul>
    </form>
  );
}

function App() {
  return (
    <>
      <Titre />
      <Paragraphe string="Voici ma CheckList" />
      <TodoList />
    </>
  );
}

export default App;
