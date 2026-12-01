export interface GameVisualAsset {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
  wide?: boolean;
}

export interface GameRuleItem {
  label?: string;
  text: string;
}

export type GameContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'list'; items: GameRuleItem[] }
  | { type: 'callout'; title: string; items: GameRuleItem[] };

export interface GameExplainerSection {
  id: string;
  title: string;
  timestamp: string;
  blocks: GameContentBlock[];
  visuals?: GameVisualAsset[];
}

export interface Season2027Game {
  slug: string;
  name: string;
  order: number;
  available: boolean;
  tagline: string;
  videoSrc?: string;
  heroImage?: {
    src: string;
    alt: string;
  };
  sections?: GameExplainerSection[];
}

export const SEASON_2027_GAMES: Season2027Game[] = [
  {
    slug: 'szachy',
    name: 'Szachy',
    order: 1,
    available: false,
    tagline: 'Turniej dwuczęściowy (zdalnie i stacjonarnie)',
  },
  {
    slug: 'worms-wmd',
    name: 'Worms W.M.D',
    order: 2,
    available: false,
    tagline: 'Szczegóły w przygotowaniu',
  },
  {
    slug: 'monopoly-f1',
    name: 'Monopoly F1',
    order: 3,
    available: false,
    tagline: 'Wyścig na planszy',
  },
  {
    slug: 'skribbl-io',
    name: 'Skribbl.io',
    order: 4,
    available: false,
    tagline: 'Mecze tematyczne z kołem fortuny',
  },
  {
    slug: 'kinect-adventures',
    name: 'Kinect Adventures',
    order: 5,
    available: false,
    tagline: 'Szczegóły w przygotowaniu',
  },
  {
    slug: 'uno',
    name: 'UNO',
    order: 6,
    available: true,
    tagline: '',
    heroImage: {
      src: '/img/2027/games/uno/thumbnail.jpg',
      alt: 'Karty UNO i logo gry',
    },
    sections: [
      {
        id: 'format-i-punktacja',
        title: 'Format i punktacja',
        timestamp: '00:00',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Liczba gier',
                text: 'Rozgrywa się 7 partii w wersję klasyczną oraz 7 partii w UNO Flip (łącznie 14 partii).',
              },
              {
                label: 'Klasyfikacja końcowa',
                text: 'Ustalana jest na podstawie łącznej liczby wygranych partii ze wszystkich 14 gier.',
              },
              {
                label: 'Punktacja sezonowa',
                text: 'Obowiązuje standardowa punktacja Sezonu 2027 - od 4 do 1 pkt zależnie od zajętego miejsca (1. miejsce – 4 pkt, 4. miejsce – 1 pkt).',
              },
            ],
          },
        ],
      },
      {
        id: 'uno-klasyczne-przebieg',
        title: 'UNO Klasyczne - przebieg gry',
        timestamp: '00:40',
        blocks: [
          {
            type: 'subheading',
            text: 'Przygotowanie',
          },
          {
            type: 'list',
            items: [
              { text: 'Każdy gracz otrzymuje 7 kart.' },
              {
                text: 'Pozostałe karty należy ułożyć zakryte jako stos losowania, a jego górną kartę odkryć obok jako stos rozgrywki. Jeśli pierwsza odkryta karta jest kartą specjalną, należy ją pominąć i odwrócić kolejną.',
              },
              {
                text: 'Grę rozpoczyna osoba po lewej stronie rozdającego, a rozgrywka toczy się zgodnie z ruchem wskazówek zegara.',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Tura gracza i zawołanie „UNO!”',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Zagranie karty',
                text: 'Gracz wykłada jedną kartę pasującą kolorem, cyfrą lub symbolem do karty na wierzchu stosu rozgrywki (dzikie karty można zagrać zawsze).',
              },
              {
                label: 'Brak karty lub dobieranie',
                text: 'Jeśli gracz nie ma pasującej karty, musi dobrać jedną kartę ze stosu losowania. Jeśli dobrana karta pasuje, można ją od razu wyłożyć; w przeciwnym razie kolejka dobiega końca. Gracz może też dobrowolnie dobrać kartę zamiast wykładać pasującą z ręki.',
              },
              {
                label: 'Wyczerpanie stosu',
                text: 'Gdy w stosie losowania skończą się karty, należy przetasować stos rozgrywki (zostawiając wierzchnią kartę), aby utworzyć nowy stos losowania.',
              },
              {
                label: 'Krzyknięcie „UNO!”',
                text: 'Wykładając przedostatnią kartę (gdy w ręce zostaje 1 karta), gracz musi krzyknąć „UNO!”. Jeśli inny gracz go przyłapie przed rozpoczęciem kolejki następnej osoby, zapominalski gracz musi dobrać 2 karty.',
              },
              {
                label: 'Wygrana',
                text: 'Partię wygrywa gracz, który jako pierwszy pozbędzie się wszystkich kart z ręki.',
              },
            ],
          },
        ],
        visuals: [
          {
            id: 'reg-match-color',
            label: 'Dopasowanie kolorem',
            caption: 'Żółta 7 wyłożona na żółtą 3.',
            src: '/img/2027/games/uno/regular-yellow7-on-yellow3.webp',
            alt: 'Żółta karta 7 wyłożona na żółtą kartę 3 w klasycznym UNO',
          },
          {
            id: 'reg-match-number',
            label: 'Dopasowanie cyfrą',
            caption: 'Czerwona 3 wyłożona na żółtą 3.',
            src: '/img/2027/games/uno/regular-red3-on-yellow3.webp',
            alt: 'Czerwona karta 3 wyłożona na żółtą kartę 3 w klasycznym UNO',
          },
        ],
      },
      {
        id: 'uno-klasyczne-karty',
        title: 'UNO Klasyczne - karty specjalne',
        timestamp: '01:35',
        blocks: [
          {
            type: 'paragraph',
            text: 'Karty specjalne w kolorze można wykładać na inne karty specjalne w tym samym kolorze.',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Weź dwie (+2)',
                text: 'Następny gracz dobiera 2 karty ze stosu losowania i traci swoją kolejkę.',
              },
              {
                label: 'Postój',
                text: 'Następny gracz traci swoją kolejkę.',
              },
              {
                label: 'Zmiana kierunku',
                text: 'Odwraca kierunek rozgrywki (zgodnie z ruchem wskazówek zegara ↔ przeciwnie).',
              },
              {
                label: 'Dzika karta „Wybierz kolor”',
                text: 'Pasuje do każdej karty i pozwala wybrać kolor, od którego ma być kontynuowana gra.',
              },
              {
                label: 'Dzika karta „Przetasowanie”',
                text: 'Pasuje do każdej karty. Gracz wykładający zbiera wszystkie karty od wszystkich graczy, tasuje je i rozdaje po jednej, zaczynając od gracza po swojej lewej (gracze mogą po tym mieć inną liczbę kart niż wcześniej). Kierunek gry pozostaje bez zmian, a wykładający wybiera nowy kolor.',
              },
            ],
          },
          {
            type: 'callout',
            title: 'Zasada turniejowa: Dzika karta +4 (modyfikacja)',
            items: [
              {
                text: 'Działa analogicznie do +2: można ją wyłożyć na dowolną kartę bez żadnych ograniczeń co do posiadanych kolorów na ręce i bez możliwości sprawdzania (wyzwania).',
              },
              {
                text: 'Gracz zagrywający +4 wybiera nowy kolor kontynuacji gry.',
              },
              {
                text: 'Dozwolone jest stackowanie wyłącznie +4 na +4 (kara sumuje się dla kolejnego gracza, który nie dołoży następnego +4, a dobierający traci kolejkę). Nie można dokładać +2 na +4 ani +4 na +2.',
              },
            ],
          },
        ],
        visuals: [
          {
            id: 'reg-add2',
            label: 'Weź dwie (+2)',
            caption: 'Następny gracz bierze 2 karty i traci kolejkę.',
            src: '/img/2027/games/uno/regular-yellow-add2.webp',
            alt: 'Żółta karta Weź dwie (+2) w klasycznym UNO',
          },
          {
            id: 'reg-block',
            label: 'Postój',
            caption: 'Blokuje kolejkę następnego gracza.',
            src: '/img/2027/games/uno/regular-yellow-block-turn.webp',
            alt: 'Żółta karta Postój w klasycznym UNO',
          },
          {
            id: 'reg-reverse',
            label: 'Zmiana kierunku',
            caption: 'Odwraca kierunek gry.',
            src: '/img/2027/games/uno/regular-yellow-swap-order.webp',
            alt: 'Żółta karta Zmiana kierunku w klasycznym UNO',
          },
          {
            id: 'reg-wild',
            label: 'Wybierz kolor',
            caption: 'Zmiana koloru bez dobierania kart.',
            src: '/img/2027/games/uno/regular-color-select.webp',
            alt: 'Dzika karta Wybierz kolor w klasycznym UNO',
          },
          {
            id: 'reg-wild-play',
            label: 'Gra po zmianie koloru',
            caption: 'Zagranie karty w wybranym kolorze.',
            src: '/img/2027/games/uno/regular-8red-on-color-select.webp',
            alt: 'Czerwona karta 8 zagrana po dzikiej karcie Wybierz kolor',
          },
          {
            id: 'reg-add4',
            label: 'Wybierz kolor + Weź cztery (+4)',
            caption: 'Zmiana koloru + stackowanie wyłącznie +4 na +4.',
            src: '/img/2027/games/uno/regular-add4.webp',
            alt: 'Dzika karta Weź cztery (+4) w klasycznym UNO',
          },
        ],
      },
      {
        id: 'uno-flip-standard',
        title: 'UNO Flip - dwie strony i strona standardowa',
        timestamp: '02:30',
        blocks: [
          {
            type: 'paragraph',
            text: 'Talia UNO Flip liczy 112 dwustronnych kart mających stronę standardową (jasną) oraz dziką (ciemną). Grę należy rozpocząć stroną standardową skierowaną do siebie, a dziką do pozostałych graczy. Stos losowania leży standardową stroną do dołu, a stos rozgrywki - standardową do góry (pierwszą kartę specjalną na starcie należy pominąć).',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Zasada karty „Odwróć” (Flip)',
                text: 'Po wyłożeniu tej karty wszystkie karty zostają odwrócone na drugą stronę: stos rozgrywki (ostatnia zagrana karta trafia na spód), stos losowania oraz karty w rękach wszystkich graczy. Jeśli na górze odwróconego stosu rozgrywki pojawi się karta specjalna, jej działania nie wykonuje się; jeśli to dzika karta, kolor wybiera osoba, która wyłożyła „Odwróć”.',
              },
              {
                label: 'Dobieranie i „UNO!”',
                text: 'Dobrane karty należy dodać do ręki zwrócone tą samą stroną, na której aktualnie toczy się gra. Zasada krzyczenia „UNO!” (kara +2 karty) obowiązuje na obu stronach.',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Karty specjalne - Strona standardowa',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Weź jedną (+1)',
                text: 'Następny gracz dobiera 1 kartę ze stosu losowania i traci swoją kolejkę.',
              },
              {
                label: 'Postój',
                text: 'Następny gracz traci swoją kolejkę.',
              },
              {
                label: 'Zmiana kierunku',
                text: 'Odwraca kierunek gry.',
              },
              {
                label: 'Dzika karta „Wybierz kolor”',
                text: 'Pasuje do każdej karty i pozwala wybrać kolor kontynuacji gry.',
              },
              {
                label: 'Dzika karta „Wybierz kolor + weź dwie” (+2)',
                text: 'Można ją wyłożyć tylko wtedy, gdy gracz nie ma w swojej ręce karty w tym samym kolorze co karta na stosie rozgrywki (dzikie karty także liczą się jako pasujące). Następny gracz może dobrać 2 karty i stracić kolejkę albo rzucić wyzwanie: jeśli podejrzany miał pasujący kolor, sam dobiera 2 karty; jeśli był niewinny, wyzywający dobiera 4 karty i traci kolejkę. Wykładający zawsze wybiera nowy kolor.',
              },
              {
                label: 'Odwróć',
                text: 'Przełącza całą grę ze strony standardowej na dziką.',
              },
            ],
          },
        ],
        visuals: [
          {
            id: 'flip-std-hand',
            label: 'Strona standardowa',
            caption: 'Przykładowe karty strony jasnej na początku partii.',
            src: '/img/2027/games/uno/flip-standard-deck-5cards.webp',
            alt: 'Pięć kart ze standardowej jasnej strony talii UNO Flip',
            wide: true,
          },
          {
            id: 'flip-std-add1',
            label: 'Weź jedną (+1)',
            caption: 'Następny gracz dobiera 1 kartę i traci kolejkę.',
            src: '/img/2027/games/uno/flip-standard-add1.webp',
            alt: 'Karta Weź jedną (+1) ze standardowej strony UNO Flip',
          },
          {
            id: 'flip-std-add2',
            label: 'Wybierz kolor + weź dwie (+2)',
            caption: 'Dzika karta z możliwością rzucenia wyzwania.',
            src: '/img/2027/games/uno/flip-standard-add2.webp',
            alt: 'Dzika karta Wybierz kolor + weź dwie (+2) ze standardowej strony UNO Flip',
          },
          {
            id: 'flip-std-flip',
            label: 'Odwróć (jasna)',
            caption: 'Odwraca wszystkie karty na dziką stronę.',
            src: '/img/2027/games/uno/flip-standard-flip-deck.webp',
            alt: 'Żółta karta Odwróć ze standardowej strony UNO Flip',
          },
        ],
      },
      {
        id: 'uno-flip-dzika',
        title: 'UNO Flip - dzika strona',
        timestamp: '03:30',
        blocks: [
          {
            type: 'paragraph',
            text: 'Po odwróceniu na dziką stronę (kolory: różowy, morski, pomarańczowy, fioletowy) rozgrywka toczy się po tej stronie do momentu wyłożenia kolejnej karty „Odwróć”.',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Weź pięć (+5)',
                text: 'Następny gracz dobiera 5 kart ze stosu losowania i traci swoją kolejkę.',
              },
              {
                label: 'Postój dla wszystkich graczy',
                text: 'Wszyscy pozostali gracze tracą swoją kolejkę, a rozgrywkę ponownie rozpoczyna gracz, który wyłożył tę kartę.',
              },
              {
                label: 'Zmiana kierunku',
                text: 'Działa tak samo jak po standardowej stronie.',
              },
              {
                label: 'Odwróć',
                text: 'Odwraca stół oraz ręce graczy z powrotem na standardową stronę.',
              },
              {
                label: 'Dzika karta „Wybierz kolor”',
                text: 'Działa tak samo jak po standardowej stronie.',
              },
              {
                label: 'Dzika karta „Wybierz kolor + weź w tym kolorze”',
                text: 'Następny gracz dobiera karty ze stosu losowania tak długo, aż wylosuje kartę w wybranym kolorze, po czym traci kolejkę. Kartę wolno zagrać tylko wtedy, gdy w ręce nie ma karty w kolorze ze stosu rozgrywki (można ją wyłożyć przy pasującym numerze lub karcie specjalnej). Przy wyzwaniu: winny zagrywający sam dobiera do wskazanego koloru; jeśli był niewinny, wyzywający dobiera do wskazanego koloru oraz 2 dodatkowe karty (dzikie karty również liczą się jako pasujące).',
              },
            ],
          },
        ],
        visuals: [
          {
            id: 'flip-dark-hand',
            label: 'Dzika strona',
            caption: 'Przykładowe karty strony ciemnej (różowy, morski, pomarańczowy, fioletowy).',
            src: '/img/2027/games/uno/flip-flipped-deck-5cards.webp',
            alt: 'Pięć kart z dzikiej ciemnej strony talii UNO Flip',
            wide: true,
          },
          {
            id: 'flip-dark-add5',
            label: 'Weź pięć (+5)',
            caption: 'Następny gracz dobiera 5 kart i traci kolejkę.',
            src: '/img/2027/games/uno/flip-flipped-add5.webp',
            alt: 'Karta Weź pięć (+5) z dzikiej strony UNO Flip',
          },
          {
            id: 'flip-dark-skipall',
            label: 'Postój dla wszystkich',
            caption: 'Zagrywający wykonuje kolejny ruch od razu.',
            src: '/img/2027/games/uno/flip-flipped-skip-all-turns.webp',
            alt: 'Różowa karta Postój dla wszystkich graczy z dzikiej strony UNO Flip',
          },
          {
            id: 'flip-dark-wild',
            label: 'Wybierz kolor (dzika strona)',
            caption: 'Wybór nowego koloru na ciemnej stronie talii.',
            src: '/img/2027/games/uno/flip-flipped-color-select.webp',
            alt: 'Dzika karta Wybierz kolor z dzikiej strony UNO Flip',
          },
          {
            id: 'flip-dark-drawcolor',
            label: 'Weź w wybranym kolorze',
            caption: 'Dobieranie aż do trafienia wskazanego koloru.',
            src: '/img/2027/games/uno/flip-flipped-draw-until-color.webp',
            alt: 'Dzika karta Wybierz kolor i weź w tym kolorze z dzikiej strony UNO Flip',
          },
          {
            id: 'flip-dark-flip',
            label: 'Odwróć (ciemna)',
            caption: 'Powrót wszystkich kart na standardową stronę.',
            src: '/img/2027/games/uno/flip-flipped-flip-deck.webp',
            alt: 'Morska karta Odwróć z dzikiej strony UNO Flip',
          },
        ],
      },
    ],
  },
];

export function getSeason2027Game(slug: string): Season2027Game | undefined {
  return SEASON_2027_GAMES.find((game) => game.slug === slug);
}
