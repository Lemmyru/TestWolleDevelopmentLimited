function formatUnit(value: number) {
  return value.toString().padStart(2, '0').split('');
}

type HomeCountdownProps = {
  remainingSeconds: number;
};

export function HomeCountdown({ remainingSeconds }: HomeCountdownProps) {
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;
  const [hourLeft, hourRight] = formatUnit(hours);
  const [minuteLeft, minuteRight] = formatUnit(minutes);
  const [secondLeft, secondRight] = formatUnit(seconds);

  return (
    <div className="wheel-countdown">
      <div className="wheel-countdown__item">
        <div className="wheel-countdown__digits" aria-label={`${hours} часов`}>
          <strong>{hourLeft}</strong>
          <strong>{hourRight}</strong>
        </div>
        <span>Часы</span>
      </div>
      <div className="wheel-countdown__separator" aria-hidden="true">:</div>
      <div className="wheel-countdown__item">
        <div className="wheel-countdown__digits" aria-label={`${minutes} минут`}>
          <strong>{minuteLeft}</strong>
          <strong>{minuteRight}</strong>
        </div>
        <span>Минуты</span>
      </div>
      <div className="wheel-countdown__separator" aria-hidden="true">:</div>
      <div className="wheel-countdown__item">
        <div className="wheel-countdown__digits" aria-label={`${seconds} секунд`}>
          <strong>{secondLeft}</strong>
          <strong>{secondRight}</strong>
        </div>
        <span>Секунды</span>
      </div>
    </div>
  );
}
