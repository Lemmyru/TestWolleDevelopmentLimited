type HomeWinPopupProps = {
  title: string;
  image: string;
  alt: string;
  leftLabel: string;
  rightLabel: string;
  hint?: string;
  onClose: () => void;
};

export function HomeWinPopup({
  title,
  image,
  alt,
  leftLabel,
  rightLabel,
  hint,
  onClose,
}: HomeWinPopupProps) {
  const isPercentLabel = rightLabel.includes('%');
  const rightValue = isPercentLabel ? rightLabel.replace('%', '') : rightLabel;

  return (
    <div className="win-popup" role="dialog" aria-modal="true" aria-label="Ваш выигрыш">
      <button type="button" className="win-popup__backdrop" aria-label="Close" onClick={onClose} />
      <div className="win-popup__card win-popup__card--home">
        <button type="button" className="win-popup__close" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <h3 className="win-popup__title">{title}</h3>
        <div className="win-popup__result win-popup__result--framed">
          <span className="win-popup__side-label win-popup__side-label--left">{leftLabel}</span>
          <img src={image} alt={alt} className="win-popup__image" />
          <span className="win-popup__side-label win-popup__side-label--right">
            {isPercentLabel ? (
              <>
                <span>{rightValue}</span>
                <span className="win-popup__percent" aria-hidden="true">%</span>
              </>
            ) : (
              rightLabel
            )}
          </span>
        </div>
        {hint ? <p className="win-popup__hint">{hint}</p> : null}
        <button type="button" className="primary-action win-popup__action" onClick={onClose}>
          Продолжить
        </button>
      </div>
    </div>
  );
}
