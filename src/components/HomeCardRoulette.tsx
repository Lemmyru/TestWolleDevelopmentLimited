import { useEffect, useRef, useState } from 'react';
import rewardGift from '../assets/featured-seasonal-and-gifts.png';
import card2 from '../assets/cards/gifts-2.png';
import card3 from '../assets/cards/gifts-3.png';
import card4 from '../assets/cards/gifts-4.png';
import card5 from '../assets/cards/gifts-5.png';
import card6 from '../assets/cards/gifts-6.png';

type RouletteItem = {
  id: number;
  image: string;
  alt: string;
  chance: number;
};

const cells = 31;
const winnerCellIndex = 15;

const items: RouletteItem[] = [
  { id: 2, image: card2, alt: 'Gift card 2', chance: 20 },
  { id: 3, image: card3, alt: 'Gift card 3', chance: 40 },
  { id: 4, image: card4, alt: 'Gift card 4', chance: 60 },
  { id: 5, image: card5, alt: 'Gift card 5', chance: 80 },
  { id: 6, image: card6, alt: 'Gift card 6', chance: 100 },
];

const CARD_WIDTH = 96;
const CARD_GAP = 12;
const STEP = CARD_WIDTH + CARD_GAP;
const DESKTOP_VIEWPORT_WIDTH = 528;

function getViewportWidth() {
  return DESKTOP_VIEWPORT_WIDTH;
}

function getWeightedItem() {
  let selected: RouletteItem | undefined;

  while (!selected) {
    const chance = Math.floor(Math.random() * 100);

    items.forEach((item) => {
      if (chance < item.chance && !selected) {
        selected = item;
      }
    });
  }

  return selected;
}

function generateTrack() {
  return Array.from({ length: cells }, () => getWeightedItem());
}

type HomeCardRouletteProps = {
  onComplete: (winner: RouletteItem) => void;
};

export function HomeCardRoulette({ onComplete }: HomeCardRouletteProps) {
  const [track, setTrack] = useState<RouletteItem[]>(() => generateTrack());
  const [winnerIndex, setWinnerIndex] = useState(winnerCellIndex);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinKey, setSpinKey] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(getViewportWidth);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const syncViewportWidth = () => {
      const measuredWidth = viewportRef.current?.clientWidth;

      if (measuredWidth) {
        setViewportWidth(measuredWidth);
      } else {
        setViewportWidth(getViewportWidth());
      }
    };

    syncViewportWidth();

    const resizeObserver = new ResizeObserver(syncViewportWidth);

    if (viewportRef.current) {
      resizeObserver.observe(viewportRef.current);
    }

    window.addEventListener('resize', syncViewportWidth);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', syncViewportWidth);
    };
  }, []);

  const translateX = -(winnerIndex * STEP - (viewportWidth - CARD_WIDTH) / 2);

  const handleSpin = () => {
    if (isSpinning) {
      return;
    }

    const nextTrack = generateTrack();

    setTrack(nextTrack);
    setSpinKey((current) => current + 1);
    setWinnerIndex(cells - 1);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setIsSpinning(true);
        setWinnerIndex(winnerCellIndex);
      });
    });

    window.setTimeout(() => {
      setIsSpinning(false);
      onComplete(nextTrack[winnerCellIndex]);
    }, 2200);
  };

  return (
    <div className="home-roulette">
      <div className="home-roulette__viewport" ref={viewportRef}>
        <div className="home-roulette__focus" aria-hidden="true" />
        <div
          key={spinKey}
          className={`home-roulette__track ${isSpinning ? 'is-spinning' : ''}`}
          style={{ transform: `translateX(${translateX}px)` }}
        >
          {track.map((card, index) => (
            <article
              key={`${card.id}-${index}`}
              className={`home-roulette__card ${index === winnerCellIndex && !isSpinning ? 'is-active' : ''}`}
            >
              <img src={card.image} alt={card.alt} className="home-roulette__image" />
            </article>
          ))}
        </div>
      </div>

      {!isSpinning ? (
        <button
          type="button"
          className="primary-action primary-action--wide wheel-controls__button home-roulette__button"
          onClick={handleSpin}
        >
          ИСПЫТАТЬ УДАЧУ
          <img className="wheel-controls__button-icon" src={rewardGift} alt="" />
        </button>
      ) : null}
    </div>
  );
}
