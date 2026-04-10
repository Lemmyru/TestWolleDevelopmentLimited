import { useEffect, useRef, useState, type PropsWithChildren } from 'react';
import androidTvIcon from '../assets/androidtv.png';
import appStoreIcon from '../assets/app store.png';
import cardIcon from '../assets/credit-card-outline.png';
import googlePlayIcon from '../assets/google play.png';
import linuxIcon from '../assets/linux.png';
import macOsIcon from '../assets/mac os.png';
import sberpayIcon from '../assets/sberpay.png';
import sbpIcon from '../assets/sbp.png';
import telegramIcon from '../assets/telegram.png';
import tetherIcon from '../assets/tether.png';
import tinkoffPayIcon from '../assets/tpay.png';
import windowsIcon from '../assets/windows.png';

type Route = '/' | '/account';

type AppLayoutProps = PropsWithChildren<{
  route: Route;
  onNavigate: (route: Route) => void;
  title: string;
}>;

type NavItem = {
  label: string;
  route?: Route;
  highlighted?: boolean;
};

type IconListItem = {
  label: string;
  icon: string;
};

type FooterColumn =
  | {
    kind: 'brand';
    title: string;
    items: string[];
  }
  | {
    kind: 'icon-list';
    title: string;
    items: IconListItem[];
  };

const navItems: NavItem[] = [
  { label: 'FAQ' },
  { label: 'Тарифы' },
  { label: 'Скачать', route: '/', highlighted: true },
  { label: 'Блог' },
  { label: 'Аккаунт', route: '/account' },
];

const footerColumns: FooterColumn[] = [
  {
    kind: 'brand',
    title: 'HIRO',
    items: ['FAQ', 'Тарифы', 'Блог', 'Роутеры', 'Партнерам', 'Аккаунт'],
  },
  {
    kind: 'icon-list',
    title: 'Скачать',
    items: [
      { label: 'IOS', icon: appStoreIcon },
      { label: 'Android', icon: googlePlayIcon },
      { label: 'Android TV', icon: androidTvIcon },
      { label: 'Windows', icon: windowsIcon },
      { label: 'Mac OS', icon: macOsIcon },
      { label: 'Linux', icon: linuxIcon },
    ],
  },
  {
    kind: 'icon-list',
    title: 'Способы оплаты',
    items: [
      { label: 'СБП', icon: sbpIcon },
      { label: 'Sberpay', icon: sberpayIcon },
      { label: 'Tinkoff Pay', icon: tinkoffPayIcon },
      { label: 'Банковская карта', icon: cardIcon },
      { label: 'Криптовалюта', icon: tetherIcon },
    ],
  },
];

export function AppLayout({ route, onNavigate, title, children }: AppLayoutProps) {
  const [isLocaleOpen, setIsLocaleOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const localeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!localeRef.current?.contains(event.target as Node)) {
        setIsLocaleOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');

    const handleMediaChange = (event: MediaQueryListEvent | MediaQueryList) => {
      if (event.matches) {
        setIsNavOpen(false);
      }
    };

    handleMediaChange(mediaQuery);

    const listener = (event: MediaQueryListEvent) => handleMediaChange(event);
    mediaQuery.addEventListener('change', listener);

    return () => {
      mediaQuery.removeEventListener('change', listener);
    };
  }, []);

  return (
    <div className="page-shell">
      <div className="app-frame">
        <header className="topbar">
          <button
            type="button"
            className={`topbar__burger ${isNavOpen ? 'is-open' : ''}`}
            aria-label="Open navigation"
            aria-expanded={isNavOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsNavOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>

          <button type="button" className="brand" onClick={() => onNavigate('/')} aria-label="Open main page">
            <span className="brand__logo">HIRO</span>
            <span className="brand__mark">VPN</span>
          </button>

          <nav
            id="mobile-navigation"
            className={`topbar__nav ${isNavOpen ? 'is-open' : ''}`}
            aria-label="Main navigation"
          >
            {navItems.map((item) => {
              const isActive = item.route === route;
              const className = ['topbar__link', item.highlighted ? 'is-highlighted' : '', isActive ? 'is-active' : '']
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  key={item.label}
                  type="button"
                  className={className}
                  onClick={() => {
                    if (item.route) {
                      onNavigate(item.route);
                    }

                    setIsNavOpen(false);
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className={`locale-switcher ${isLocaleOpen ? 'is-open' : ''}`} ref={localeRef}>
            <button
              type="button"
              className="topbar__locale"
              aria-haspopup="menu"
              aria-expanded={isLocaleOpen}
              onClick={() => setIsLocaleOpen((current) => !current)}
            >
              <span>РУ</span>
              <span className="topbar__locale-chevron" aria-hidden="true">⌄</span>
            </button>

            {isLocaleOpen ? (
              <div className="locale-switcher__menu" role="menu" aria-label="Language menu">
                <button type="button" className="locale-switcher__item" role="menuitem">
                  Пусто
                </button>
              </div>
            ) : null}
          </div>
        </header>

        <div className="page-title">
          <h1>{title}</h1>
        </div>

        {children}

        <footer className="footer">
          <div className="footer__grid">
            {footerColumns.map((column) => (
              <section key={column.title} className="footer__column">
                {column.kind === 'brand' ? (
                  <div className="footer__brand">
                    <span className="footer__brand-logo">HIRO</span>
                    <span className="footer__brand-mark">VPN</span>
                  </div>
                ) : (
                  <h2>{column.title}</h2>
                )}
                <ul>
                  {column.kind === 'icon-list'
                    ? column.items.map((item) => (
                      <li key={item.label}>
                        <img className="footer__item-icon" src={item.icon} alt="" />
                        <span>{item.label}</span>
                      </li>
                    ))
                    : column.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                </ul>
              </section>
            ))}

            <section className="footer__column footer__support">
              <h2>Поддержка 24/7</h2>
              <button type="button" className="support-pill">
                Telegram
                <img className="support-pill__icon" src={telegramIcon} alt="" />
              </button>
              <ul>
                <li>Публичная оферта</li>
                <li>Пользовательское соглашение</li>
              </ul>
            </section>
          </div>

          <p className="footer__copyright">© 2025 Wolle Development Limited. Все права защищены.</p>
        </footer>
      </div>
    </div>
  );
}
