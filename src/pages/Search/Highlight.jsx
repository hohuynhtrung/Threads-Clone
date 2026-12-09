function Highlight({ text = "", query = "" }) {
  const q = query.trim();
  const index = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (index < 0) return <span>{text}</span>;

  return (
    <span>
      {text.slice(0, index)}
      <strong className="text-foreground font-semibold">
        {text.slice(index, index + q.length)}
      </strong>
      {text.slice(index + q.length)}
    </span>
  );
}

export default Highlight;
