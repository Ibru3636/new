import { useState } from "react";

export default function AddSnippetModal({ addSnippet, close }) {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("JavaScript");

  const submit = () => {
    addSnippet({
      id: Date.now(),
      title,
      code,
      language
    });
    close();
  };

  return (
    <div className="modal">
      <div className="modal-box">
        <h2>Add Snippet</h2>

        <input
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <select onChange={(e) => setLanguage(e.target.value)}>
          <option>JavaScript</option>
          <option>Python</option>
          <option>C++</option>
        </select>

        <textarea
          placeholder="Code..."
          onChange={(e) => setCode(e.target.value)}
        />

        <div className="modal-actions">
           <button onClick={submit}>Save</button>
          <button onClick={close}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

