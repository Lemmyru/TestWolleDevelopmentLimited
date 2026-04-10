type InviteCardProps = {
  title: string;
  text: string;
  action: string;
};

function renderText(text: string) {
  return text.split('<br>').map((line, index, lines) => (
    <span key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 ? <br /> : null}
    </span>
  ));
}

export function InviteCard({ title, text, action }: InviteCardProps) {
  return (
    <aside className="invite-card">
      <div className="invite-card__label">Доступен</div>
      <h3>{title}</h3>
      <p>{renderText(text)}</p>
      <button type="button" className="invite-card__button">
        {action}
      </button>
    </aside>
  );
}
