export default function Topbar({ setSearch, openModal }) {
  return (
    <div className="topbar">
      <input
        placeholder=" Search snippets..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={openModal}>+ Snippet</button>
    </div>
  );
}

