import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import SnippetList from "./components/SnippetList";
import SnippetForm from "./components/SnippetForm";
import "./App.css";

export default function SnippetApp() {

  const [snippets, setSnippets] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("snippets"));
    if (saved) setSnippets(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("snippets", JSON.stringify(snippets));
  }, [snippets]);

  const addSnippet = (snippet) =>
    setSnippets([...snippets, snippet]);

  const deleteSnippet = (id) =>
    setSnippets(snippets.filter(s => s.id !== id));

  const filtered = snippets.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="layout">

      <Sidebar />

      <div className="main">

        <Topbar
          setSearch={setSearch}
          openModal={() => setShowModal(true)}
        />

        <SnippetList
          snippets={filtered}
          deleteSnippet={deleteSnippet}
        />

      </div>

      {showModal && (
        <SnippetForm addSnippet={addSnippet} />
      )}

    </div>
  );
}