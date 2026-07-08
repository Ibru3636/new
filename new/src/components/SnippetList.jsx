import SnippetCard from "./SnippetCard";

export default function SnippetList({ snippets, deleteSnippet }) {
  return (
    <div className="grid">
      {snippets.map(s => (
        <SnippetCard
          key={s.id}
          snippet={s}
          deleteSnippet={deleteSnippet}
        />
      ))}
    </div>
  );
}

