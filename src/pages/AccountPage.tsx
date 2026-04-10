import rewardGift from '../assets/featured-seasonal-and-gifts.png';
import finalDay from '../assets/final.png';
import wheelSymbol from '../assets/symbol.png';
import { HomeCountdown } from '../components/HomeCountdown';
import { InviteCard } from '../components/InviteCard';
import { QuestTaskCard } from '../components/QuestTaskCard';
import { accountTasks, inviteCard } from '../data/rewards';
import { useSharedCountdown } from '../hooks/useSharedCountdown';

function AccountPage() {
  const { remainingSeconds } = useSharedCountdown();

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

          <HomeCountdown remainingSeconds={remainingSeconds} />

          <p className="wheel-note">
            Крути колесо 7 дней подряд без пропусков
            <br />
            и получи на 7-й день гарантированный 1 день подписки!
          </p>

          <div className="wheel-controls">
            <div className="wheel-pagination">
              <div className="wheel-pagination__track" />
              {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                <span
                  key={item}
                  className={[
                    item === 1 ? 'wheel-pagination__item--first' : '',
                    item === 7 ? 'is-accent' : '',
                  ].filter(Boolean).join(' ')}
                >
                  {item === 7 ? (
                    <img className="wheel-pagination__final-image" src={finalDay} alt="7 day reward" />
                  ) : (
                    item
                  )}
                </span>
              ))}
            </div>

            <button type="button" className="primary-action primary-action--wide wheel-controls__button">
              ЗАБРАТЬ НАГРАДУ
              <img className="wheel-controls__button-icon" src={rewardGift} alt="" />
            </button>
          </div>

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
    </main>
  );
}

export default AccountPage;
