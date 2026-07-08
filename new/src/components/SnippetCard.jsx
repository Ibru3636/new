export default function SnippetCard({ snippet, deleteSnippet }) {
  return (
    <div className="card">
      <h3>{snippet.title}</h3>

      <span className="tag">{snippet.language}</span>

      <pre>
        <code>{snippet.code}</code>
      </pre>

      <button
        className="delete"
        onClick={() => deleteSnippet(snippet.id)}
      >
        Delete
      </button>
    </div>
  );
}

