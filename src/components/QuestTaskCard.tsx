type QuestTaskCardProps = {
  title: string;
  text: string;
};

export function QuestTaskCard({ title, text }: QuestTaskCardProps) {
  return (
    <article className="task-card">
      <div className="task-card__badge">Выполнен</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
