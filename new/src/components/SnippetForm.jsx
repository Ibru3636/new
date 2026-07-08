import { useState } from "react";

export default function SnippetForm({ addSnippet }) {
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [category, setCategory] = useState("General");
  const [code, setCode] = useState("");

  const submit = (e) => {
    e.preventDefault();

    addSnippet({
      id: Date.now(),
      title,
      language,
      category,
      code
    });

    setTitle("");
    setCode("");
  };

  return (
    <div className="modal">
      <div className="modal-box">

        <h2>Add Snippet</h2>

        <input
          placeholder="Snippet Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>JavaScript</option>
          <option>Python</option>
          <option>C++</option>
          <option>Java</option>
          <option>TypeScript</option>
          <option>Go</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>General</option>
          <option>Algorithm</option>
          <option>Frontend</option>
          <option>Backend</option>
          <option>Database</option>
        </select>

        <textarea
          placeholder="Paste your beautiful code here..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <div className="modal-actions">
          <button onClick={submit}>Save</button>
        </div>

      </div>
    </div>
  );
}
