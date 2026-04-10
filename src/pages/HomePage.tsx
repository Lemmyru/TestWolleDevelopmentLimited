import { useEffect, useState } from 'react';
import saleGift from '../assets/cards/sale-gift.png';
import skipGift from '../assets/cards/skip.png';
import timeGift from '../assets/cards/time-gift.png';
import wheelSymbol from '../assets/symbol.png';
import { HomeCountdown } from '../components/HomeCountdown';
import { HomeCardRoulette } from '../components/HomeCardRoulette';
import { HomeWinPopup } from '../components/HomeWinPopup';
import { InviteCard } from '../components/InviteCard';
import { QuestTaskCard } from '../components/QuestTaskCard';
import { accountTasks, inviteCard } from '../data/rewards';
import { startSharedCountdown, useSharedCountdown } from '../hooks/useSharedCountdown';

type WinnerCard = {
  id: number;
  title: string;
  image: string;
  alt: string;
  leftLabel: string;
  rightLabel: string;
  hint?: string;
};

function getPopupReward(id: number): WinnerCard {
  if (id === 4) {
    return {
      id,
      title: 'Поздравляем! Вы выиграли',
      image: timeGift,
      alt: 'Вы выиграли время',
      leftLabel: 'бесплатные',
      rightLabel: '6 часов',
      hint: 'Активируйте в течение 24 часов',
    };
  }

  if (id === 6) {
    return {
      id,
      title: 'В другой раз повезёт!',
      image: skipGift,
      alt: 'Вы выиграли пропуск',
      leftLabel: 'попробуйте',
      rightLabel: 'завтра',
    };
  }

  if (id === 2) {
    return {
      id,
      title: 'Поздравляем! Вы выиграли',
      image: saleGift,
      alt: 'Вы выиграли скидку 50%',
      leftLabel: 'скидка',
      rightLabel: '50%',
      hint: 'Активируйте в течение 24 часов',
    };
  }

  if (id === 3) {
    return {
      id,
      title: 'Поздравляем! Вы выиграли',
      image: saleGift,
      alt: 'Вы выиграли скидку 30%',
      leftLabel: 'скидка',
      rightLabel: '30%',
      hint: 'Активируйте в течение 24 часов',
    };
  }

  return {
    id,
    title: 'Поздравляем! Вы выиграли',
    image: saleGift,
    alt: 'Вы выиграли скидку',
    leftLabel: 'скидка',
    rightLabel: '20%',
    hint: 'Активируйте в течение 24 часов',
  };
}

function HomePage() {
  const [isRouletteVisible, setIsRouletteVisible] = useState(true);
  const [winnerCard, setWinnerCard] = useState<WinnerCard | null>(null);
  const { isActive: isCountdownActive, remainingSeconds } = useSharedCountdown();

  useEffect(() => {
    if (!isCountdownActive) {
      setIsRouletteVisible(true);
    }
  }, [isCountdownActive]);

  const handleRouletteComplete = (winner: { id: number }) => {
    startSharedCountdown();
    setIsRouletteVisible(false);
    setWinnerCard(getPopupReward(winner.id));
  };

  return (
    <main className="account-page">
      <section className="account-page__headline">
        <h2>Квесты</h2>
        <button type="button" className="account-page__close" aria-label="Close">
          ×
        </button>
      </section>

      <section className="account-page__hero">
        <div className="account-page__hero-main">
          <div className="wheel-intro">
            <div>
              <h3>КОЛЕСО ФОРТУНЫ</h3>
              <p>Испытайте удачу раз в день <br />и выигрывайте бонусы для VPN!</p>
            </div>
            <div className="wheel-intro__token">
              <img
                className="wheel-intro__token-image"
                src={wheelSymbol}
                alt=""
              />
            </div>
          </div>

          {isRouletteVisible && !isCountdownActive ? (
            <HomeCardRoulette onComplete={handleRouletteComplete} />
          ) : (
            <HomeCountdown remainingSeconds={remainingSeconds} />
          )}

          <p className="wheel-note">
            Крути колесо 7 дней подряд без пропусков
            <br />
            и получи на 7-й день гарантированный 1 день подписки!
          </p>

        </div>

        <InviteCard
          title={inviteCard.title}
          text={inviteCard.text}
          action={inviteCard.action}
        />
      </section>

      <section className="task-grid">
        {accountTasks.map((task) => (
          <QuestTaskCard
            key={task.title}
            title={task.title}
            text={task.text}
          />
        ))}
      </section>

      {winnerCard ? (
        <HomeWinPopup
          title={winnerCard.title}
          image={winnerCard.image}
          alt={winnerCard.alt}
          leftLabel={winnerCard.leftLabel}
          rightLabel={winnerCard.rightLabel}
          hint={winnerCard.hint}
          onClose={() => setWinnerCard(null)}
        />
      ) : null}
    </main>
  );
}

export default HomePage;
