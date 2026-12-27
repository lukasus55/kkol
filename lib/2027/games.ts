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
    available: true,
    tagline: '',
    heroImage: {
      src: '/img/2027/games/chess/thumbnail.jpg',
      alt: 'Szachownica i figury szachowe',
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
                label: 'Format dwuczęściowy',
                text: 'Turniej szachowy składa się z dwóch niezależnych części: fazy zdalnej oraz finałowego turnieju pucharowego.',
              },
              {
                label: 'Punktacja sezonowa',
                text: 'W każdej z dwóch części przyznawane są standardowe punkty Sezonu 2027 (od 4 do 1 pkt za miejsca 1.-4.). Łącznie w szachach można zdobyć do 8 pkt.',
              },
            ],
          },
        ],
      },
      {
        id: 'czesc-1-zdalna',
        title: 'Część 1 - Zdalnie',
        timestamp: '00:30',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Sesja 1',
                text: 'Faza kołowa („każdy z każdym”) rozgrywana tempem 10+5 (10 minut na zawodnika + 5 sekund bonusu za każdy ruch).',
              },
              {
                label: 'Sesja 2',
                text: 'Faza kołowa - rewanże ze zamianą kolorów bierek, rozgrywana tempem 10+5.',
              },
              {
                label: 'Rozstrzygnięcie Części 1',
                text: 'Łączne wyniki po obu sesjach tworzą klasyfikację końcową Części 1 (przyznawane są punkty 4-1 pkt) oraz ustalają rozstawienie w Części 2.',
              },
            ],
          },
        ],
      },
      {
        id: 'czesc-2-final',
        title: 'Część 2 - Finał',
        timestamp: '01:00',
        blocks: [
          {
            type: 'paragraph',
            text: 'Druga część turnieju odbywa się w miarę możliwości stacjonarnie i rozgrywana jest w systemie pucharowym.',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Półfinały',
                text: 'Pary półfinałowe tworzone są na podstawie rozstawienia z Części 1: 1. miejsce vs 4. miejsce oraz 2. miejsce vs 3. miejsce.',
              },
              {
                label: 'Mecz o 3. miejsce i Finał',
                text: 'Zwycięzcy półfinałów grają o 1. miejsce w Finale, a przegrani mierzą się w meczu o 3. miejsce. Obie fazy rozgrywane są tempem 15+5.',
              },
              {
                label: 'Punktacja Części 2',
                text: 'Za miejsca końcowe w Części 2 punkty do tabeli sezonu przyznawane są analogicznie do Części 1 (od 4 do 1 pkt).',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'worms-wmd',
    name: 'Worms W.M.D',
    order: 2,
    available: false,
    tagline: 'Szczegóły w przygotowaniu',
    heroImage: {
      src: '/img/2027/games/worms/thumbnail.jpg',
      alt: 'Grafika gry Worms W.M.D',
    },
  },
  {
    slug: 'monopoly-f1',
    name: 'Monopoly F1',
    order: 3,
    available: true,
    tagline: '',
    heroImage: {
      src: '/img/2027/games/monopolyf1/thumbnail.webp',
      alt: 'Plansza oraz elementy gry Monopoly Formula 1',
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
                label: 'Format rozgrywki',
                text: 'Rozgrywa się 1 partię do momentu ukończenia 2 okrążeń na torze Monopoly Grand Prix™ lub wyeliminowania 3 zawodników.',
              },
              {
                label: 'Punktacja sezonowa',
                text: 'Obowiązuje standardowa punktacja Sezonu 2027 - od 4 do 1 pkt zależnie od zajętego miejsca (1. miejsce - 4 pkt, 4. miejsce - 1 pkt).',
              },
            ],
          },
          {
            type: 'callout',
            title: 'Zasada turniejowa: 2 okrążenia i remisy (modyfikacje)',
            items: [
              {
                label: 'Dystans wyścigu',
                text: 'W standardowej instrukcji gra kończy się po 1 okrążeniu toru Monopoly Grand Prix™. W Sezonie 2027 wyścig trwa do ukończenia 2 pełnych okrążeń (lub wyeliminowania 3 graczy).',
              },
              {
                label: 'Remis przy 1 tytule',
                text: "Jeżeli dwóch różnych graczy zdobędzie po jednym tytule (jeden Drivers' Championship, a drugi Constructors' Championship), wartość posiadłości nie ma znaczenia - obaj zawodnicy zajmują ex aequo 1. miejsce.",
              },
              {
                label: 'Tiebreakery przy 0 tytułach',
                text: 'Kolejność i ewentualne remisy wśród graczy bez zdobytego tytułu (0 tytułów) rozstrzyga łączna wartość posiadanych punktów oraz posiadłości (kart Wyścigu).',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Dwa sposoby na zwycięstwo (według instrukcji)',
          },
          {
            type: 'list',
            items: [
              {
                label: "Drivers' Championship",
                text: 'Gracz, który jako pierwszy ukończy wymagane okrążenia (w sezonie 2027: 2 okrążenia) i przekroczy linię mety na torze Monopoly Grand Prix™, kończy grę i zdobywa tytuł Mistrza Świata Kierowców.',
              },
              {
                label: "Constructors' Championship",
                text: 'Po zakończeniu gry każdy gracz pobiera z Banku punkty za posiadane karty Wyścigu (podwójnie za pełny zestaw kolorystyczny) i sumuje wszystkie swoje punkty. Zwycięzca klasyfikacji punktowej zdobywa tytuł Mistrza Świata Konstruktorów.',
              },
            ],
          },
        ],
      },
      {
        id: 'przygotowanie',
        title: 'Przygotowanie do gry',
        timestamp: '00:40',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Bankier i punkty startowe',
                text: 'Należy wybrać jedną osobę pełniącą rolę Bankiera (odpowiada za punkty oraz karty Wyścigu w Banku; własne punkty musi trzymać osobno). Każdy gracz otrzymuje z Banku 300 punktów: 5 × 50 oraz 5 × 10.',
              },
              {
                label: 'Talie i kości',
                text: 'Karty Kierowcy oraz karty Bolidu należy potasować i położyć awersem do dołu na wyznaczonych polach na środku planszy. Obie kości (czerwoną i białą kość F1®) kładzie się obok planszy.',
              },
              {
                label: 'Zespoły i pionki',
                text: 'Każdy gracz wybiera jeden z 11 zespołów, kładzie przed sobą jego matę awersem do góry, ustawia pionek-bolid na polu START, a kask kierowcy na linii startowej wewnętrznego toru Monopoly Grand Prix™. Nieużywane elementy odkłada się do pudełka.',
              },
              {
                label: 'Karty Pit Stopu i kolejność startu',
                text: 'Każdy gracz rzuca czerwoną kością. Osoba z najwyższym wynikiem jako pierwsza wybiera jedną kartę Pit Stopu i kładzie ją na czerwono-żółtym pasku swojej maty; kolejni gracze wybierają zgodnie z ruchem wskazówek zegara (w lewo). Gracz wybierający kartę Pit Stopu jako ostatni otrzymuje pole position i rozpoczyna pierwszą turę.',
              },
            ],
          },
        ],
        visuals: [
          {
            id: 'mf1-board',
            label: 'Plansza i tor Grand Prix',
            caption: 'Plansza główna z wewnętrznym torem Monopoly Grand Prix™.',
            src: '/img/2027/games/monopolyf1/board.webp',
            alt: 'Plansza do gry Monopoly Formula 1 z zewnętrznymi polami i wewnętrznym torem wyścigowym',
          },
          {
            id: 'mf1-pawns',
            label: 'Pionek-bolid i kask',
            caption: 'Bolid porusza się po planszy głównej, a kask po torze Grand Prix.',
            src: '/img/2027/games/monopolyf1/pawns.webp',
            alt: 'Czerwony metalowy pionek bolidu oraz pionek kasku kierowcy',
          },
          {
            id: 'mf1-dices',
            label: 'Kość F1® i czerwona kość',
            caption: 'Biała kość aktywuje zdolności zespołu; czerwona określa ruch.',
            src: '/img/2027/games/monopolyf1/dices.webp',
            alt: 'Biała kość z logo F1 oraz czerwona sześcienna kość liczbowa',
          },
        ],
      },
      {
        id: 'tura-i-pola-akcji',
        title: 'Przebieg tury, zdolności zespołów i pola akcji',
        timestamp: '01:30',
        blocks: [
          {
            type: 'subheading',
            text: 'Przebieg tury',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Rzut i ruch',
                text: 'Gracz rzuca obiema kośćmi i przesuwa pionek-bolid zgodnie z ruchem wskazówek zegara o liczbę pól wyrzuconą na kościach.',
              },
              {
                label: 'Symbol F1® na kości',
                text: 'Wyrzucenie symbolu F1® pozwala aktywować specjalną zdolność swojego zespołu opisaną na macie (ruch odbywa się o liczbę oczek z czerwonej kości lub zgodnie z zasadą danej zdolności).',
              },
              {
                label: 'Dublety',
                text: 'Wyrzucenie dubletu daje prawo do ponownego rzutu i kolejnej tury. Trzy dublety wyrzucone z rzędu skutkują natychmiastowym pójściem do Więzienia (bez kończenia trzeciej tury).',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Pola akcji',
          },
          {
            type: 'list',
            items: [
              {
                label: 'START',
                text: 'Po dotarciu do pola START należy się na nim bezwzględnie zatrzymać (nawet przy większym rzucie kośćmi), pobrać 20 punktów z Banku i wziąć udział w Monopoly Grand Prix™.',
              },
              {
                label: 'Bolid i Kierowca',
                text: 'Pobiera się pierwszą kartę z wierzchu odpowiedniej talii. Karty oznaczone do zatrzymania kładzie się przed sobą (części z ikoną zębatki z talii Bolid umieszcza się na polach z zębatką na macie zespołu). Pozostałe polecenia wykonuje się od razu, a kartę odkłada na spód talii.',
              },
              {
                label: 'Części na macie zespołu',
                text: 'Części nie wolno usuwać z maty poza polem Bezpłatny Parking. Jeśli oba miejsca na macie są zajęte, nową część można odłożyć lub zamienić z jedną z posiadanych. Dwie identyczne części na macie podwajają uzyskiwaną premię.',
              },
              {
                label: 'Bezpłatny Parking',
                text: 'Pozwala usunąć dowolne niepotrzebne części z maty swojego zespołu (odkłada się je na spód talii Bolid).',
              },
              {
                label: 'Odwiedzający / Idź do Więzienia',
                text: 'Zatrzymanie na polu Odwiedzający nie niesie konsekwencji. Pole Idź do Więzienia przenosi pionek bezpośrednio do Więzienia bez pobierania 20 punktów za START i bez udziału w Grand Prix (w Więzieniu nadal można brać udział w wyścigach-wyzwaniach, pobierać opłaty i wymieniać się).',
              },
              {
                label: 'Wyjście z Więzienia',
                text: 'Na początku swojej tury gracz ma 3 możliwości: zapłacić 10 punktów do Banku, użyć karty Wyjdź bezpłatnie z Więzienia albo wyrzucić dublet (maksymalnie 3 próby; po 3. nieudanej próbie gracz płaci 10 punktów grzywny i przesuwa się o ostatni wynik).',
              },
              {
                label: 'Kara Przejazdu / Doliczony Czas',
                text: 'Gracz wpłaca do Banku kwotę podaną na polu (20 lub 10 punktów).',
              },
              {
                label: 'Przyspieszenie',
                text: 'Po zatrzymaniu na tym polu można przenieść pionek na dowolne pole pomiędzy tym a kolejnym polem Przyspieszenie i rozpatrzyć jego akcję (lub zostać na miejscu).',
              },
            ],
          },
        ],
        visuals: [
          {
            id: 'mf1-team-ferrari',
            label: 'Mata zespołu (Ferrari)',
            caption: 'Opis zdolności zespołu przy wyrzuceniu F1® oraz 2 miejsca na części.',
            src: '/img/2027/games/monopolyf1/team-ferrari.webp',
            alt: 'Mata zespołu Scuderia Ferrari HP z opisem zdolności i miejscami na części',
          },
          {
            id: 'mf1-team-alpine',
            label: 'Mata zespołu (Alpine)',
            caption: 'Każdy z 11 zespołów ma inną zdolność specjalną na swojej macie.',
            src: '/img/2027/games/monopolyf1/team-alpine.webp',
            alt: 'Mata zespołu BWT Alpine Formula One Team z opisem zdolności',
          },
          {
            id: 'mf1-bolid-back',
            label: 'Talia Bolid (rewers)',
            caption: 'Talia z ulepszeniami części bolidu oraz akcjami specjalnymi.',
            src: '/img/2027/games/monopolyf1/bolid-back.webp',
            alt: 'Rewers karty z talii Bolid',
          },
          {
            id: 'mf1-bolid-front',
            label: 'Karta Bolid (przykład)',
            caption: 'Przykładowa karta akcji z talii Bolid.',
            src: '/img/2027/games/monopolyf1/bolid-front.webp',
            alt: 'Awers karty Zespół Kliencki z talii Bolid',
          },
          {
            id: 'mf1-kierowca-back',
            label: 'Talia Kierowca (rewers)',
            caption: 'Talia kart zdarzeń oraz jednorazowych premii kierowcy.',
            src: '/img/2027/games/monopolyf1/kierowca-back.webp',
            alt: 'Rewers karty z talii Kierowca',
          },
          {
            id: 'mf1-kierowca-front',
            label: 'Karta Kierowca (przykład)',
            caption: 'Karta zatrzymywana przed sobą do momentu użycia.',
            src: '/img/2027/games/monopolyf1/kierowca-front.webp',
            alt: 'Awers karty Przewaga Gospodarza z talii Kierowca',
          },
        ],
      },
      {
        id: 'wyscigi-i-wyzwania',
        title: 'Wyścigi i wyścigi-wyzwania',
        timestamp: '02:25',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Wyścigi bez właściciela',
                text: 'Po zatrzymaniu się na wolnym wyścigu gracz może wpłacić do Banku wskazaną kwotę, aby zostać liderem wyścigu i pobrać kartę Wyścigu. Jeśli nie chce lub nie może zapłacić, dowolny rywal może wpłacić do Banku 30 punktów, aby wywołać licytację - chętni rzucają czerwoną kością, a najwyższy wynik zdobywa kartę.',
              },
              {
                label: 'Wyścigi mające lidera (wyzwanie)',
                text: 'Zamiast płacić czynsz, gracz zatrzymujący się na cudzym polu Wyścigu musi rzucić liderowi wyzwanie. Pretendent bierze czerwoną kość, a lider wyścigu białą kość F1®. Obaj rzucają jednocześnie i dodają premie z części na swojej macie zespołu.',
              },
              {
                label: 'Rozstrzygnięcie wyzwania',
                text: 'Wygrywa wyższy wynik (wyrzucenie symbolu F1® przez lidera daje mu natychmiastowe zwycięstwo; w przypadku remisu również wygrywa lider). Gdy wygra pretendent, nie płaci opłaty i odbiera kartę Wyścigu (chyba że należy ona do kompletnego zestawu kolorystycznego lidera). Gdy wygra lider, pretendent płaci mu opłatę za wyzwanie z odwrotu karty.',
              },
              {
                label: 'Wyjątek - Montreal i Singapur',
                text: 'W wyścigach w Montrealu (Kanada) oraz w Singapurze lider rzuca kością F1®, a przy kompletnym zestawie kolorystycznym dodatkowo czerwoną kością - wówczas przegrany płaci dziesięciokrotność sumy wyrzuconych oczek.',
              },
              {
                label: 'Kompletny zestaw kolorystyczny',
                text: 'Zebranie wszystkich wyścigów w jednym kolorze podwaja opłatę za wyzwanie i chroni karty przed utratą w wyścigach-wyzwaniach.',
              },
            ],
          },
        ],
        visuals: [
          {
            id: 'mf1-track-challenge',
            label: 'Karta Wyścigu - wyzwanie',
            caption: 'Porównanie rzutów kośćmi oraz premii z części podczas wyzwania.',
            src: '/img/2027/games/monopolyf1/track-challenge.webp',
            alt: 'Karta Wyścigu Barcelona z zasadą wyścigu-wyzwania',
          },
          {
            id: 'mf1-track-facts',
            label: 'Karta Wyścigu - opłaty',
            caption: 'Standardowa i podwojona opłata za wyzwanie oraz dane toru.',
            src: '/img/2027/games/monopolyf1/track-facts.webp',
            alt: 'Odwrotna strona karty Wyścigu Barcelona z opłatami za wyzwanie',
          },
        ],
      },
      {
        id: 'monopoly-grand-prix',
        title: 'Monopoly Grand Prix™ i karty Pit Stopu',
        timestamp: '03:15',
        blocks: [
          {
            type: 'paragraph',
            text: 'Za każdym razem, gdy gracz dotrze na pole START, pobiera 20 punktów z Banku i rozgrywa ruch swoim kaskiem na wewnętrznym torze Monopoly Grand Prix™. Gracz rzuca obiema kośćmi i przesuwa kask o sumę wyrzuconych oczek; wyrzucenie symbolu F1® przesuwa kask na najbliższe przed nim pole F1®, a następnie o liczbę oczek z czerwonej kości.',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Karty Pit Stopu',
                text: 'Każdy gracz może użyć swojej karty Pit Stopu raz na całą grę - zamiar jej użycia należy zgłosić przed rzutem kośćmi. W zależności od sumy oczek na kościach do ruchu dodaje się lub odejmuje pola wskazane na karcie (wynik 1-7: -2 pola, wynik 8-12: +3 pola). Przy wyrzuceniu F1® kask przeskakuje na następne pole F1®, a następnie przesuwa się o wartość z czerwonej kości po zastosowaniu karty Pit Stopu oraz premii z części.',
              },
              {
                label: 'Strefa żółta',
                text: 'Posiadanie części OPONY POŚREDNIE dodaje +4 pola do ruchu (jeśli ruch zaczyna się lub kończy w tej strefie).',
              },
              {
                label: 'Strefy niebieskie (mokry tor)',
                text: 'Gracz musi zatrzymać się w tej strefie w bieżącej turze, nawet jeśli kości wskazały większą liczbę pól - chyba że posiada część OPONY DESZCZOWE.',
              },
              {
                label: 'Strefy białe',
                text: 'Posiadanie części OPONY TWARDE dodaje +4 pola do ruchu.',
              },
              {
                label: 'Strefa czerwona',
                text: 'Posiadanie części OPONY MIĘKKIE dodaje +4 pola do ruchu.',
              },
            ],
          },
        ],
        visuals: [
          {
            id: 'mf1-pit-front',
            label: 'Karta Pit Stopu (awers)',
            caption: 'Jednorazowy modyfikator ruchu zgłaszany przed rzutem kośćmi.',
            src: '/img/2027/games/monopolyf1/pit-stop-front.webp',
            alt: 'Awers czerwonej karty Pit Stop z modyfikatorem rzutu',
          },
          {
            id: 'mf1-pit-back',
            label: 'Karta Pit Stopu (rewers)',
            caption: 'Karta przechowywana na czerwono-żółtym pasku maty zespołu.',
            src: '/img/2027/games/monopolyf1/pit-stop-back.webp',
            alt: 'Rewers karty Pit Stop z sylwetką bolidu',
          },
        ],
      },
      {
        id: 'transakcje-dlugi-koniec',
        title: 'Transakcje, długi i koniec gry',
        timestamp: '04:00',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Transakcje i wymiany',
                text: 'W dowolnym momencie gracze mogą kupować, sprzedawać oraz wymieniać między sobą karty Wyścigu, części Bolidu i karty Wyjdź bezpłatnie z Więzienia. Nie wolno pożyczać punktów innym graczom.',
              },
              {
                label: 'Brak punktów i bankructwo',
                text: 'Gdy brakuje punktów na opłacenie należności, gracz może sprzedać karty Wyścigu do Banku za połowę ich oryginalnego kosztu (zaokrągloną w górę) albo sprzedać karty i części rywalom po uzgodnionej cenie (również wyższej). Jeśli nadal nie jest w stanie spłacić długu, odpada z gry.',
              },
              {
                label: 'Przekazanie majątku po odpadnięciu',
                text: 'Przy długu wobec rywala bankrut oddaje mu wszystkie karty Wyścigu, części i karty wyjścia z Więzienia. Przy długu wobec Banku zwraca karty Wyścigu do Banku (Bankier od razu wystawia je na licytację od 30 punktów za pomocą czerwonej kości), a części i karty wyjścia z Więzienia odkłada na spód odpowiednich talii.',
              },
              {
                label: 'Warunek zakończenia partii',
                text: 'Gra kończy się natychmiast, gdy jeden z graczy ukończy 2 okrążenia na torze Monopoly Grand Prix™ lub gdy 3 zawodników odpadnie z rozgrywki.',
              },
            ],
          },
          {
            type: 'callout',
            title: 'Zasada turniejowa: sprzedaż posiadłości do Banku (modyfikacja)',
            items: [
              {
                text: 'W przeciwieństwie do standardowej instrukcji, w przypadku braku punktów posiadłość (kartę Wyścigu) można sprzedać do Banku jedynie za połowę jej oryginalnego kosztu zaokrągloną w górę - a nie za pełną cenę.',
              },
              {
                text: 'Innemu graczowi można oczywiście sprzedać posiadłość za więcej, po wspólnie uzgodnionej cenie.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'skribbl-io',
    name: 'Skribbl.io',
    order: 4,
    available: true,
    tagline: '',
    heroImage: {
      src: '/img/2027/games/skribblio/thumbnail.jpg',
      alt: 'Grafika gry Skribbl.io',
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
                label: 'Struktura meczu',
                text: 'Każdy mecz składa się z 5 rund: 1 rundy standardowej oraz 4 rund tematycznych wylosowanych z koła fortuny.',
              },
              {
                label: 'Punktacja sezonowa',
                text: 'Obowiązuje standardowa punktacja Sezonu 2027 - od 4 do 1 pkt zależnie od zajętego miejsca (1. miejsce - 4 pkt, 4. miejsce - 1 pkt).',
              },
            ],
          },
        ],
      },
      {
        id: 'kategorie-tematyczne',
        title: 'Kategorie tematyczne (koło fortuny)',
        timestamp: '00:30',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tematy 4 rund tematycznych losowane są z koła fortuny spośród następujących kategorii:',
          },
          {
            type: 'list',
            items: [
              { text: 'Przedmioty codziennego użytku' },
              {
                text: 'Zawody i postacie fikcyjne (np. hydraulik, kominiarz, czarnoksiężnik, wampir)',
              },
              { text: 'Dyscypliny sportowe i aktywności' },
              {
                text: 'Popkultura (tytuły/postacie z gier wideo, filmów itp.)',
              },
              { text: 'Geografia' },
              { text: 'Znane marki' },
            ],
          },
        ],
      },
      {
        id: 'zasady-gry',
        title: 'Zasady działania gry',
        timestamp: '01:00',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Rysowanie hasła',
                text: 'W każdej rundzie każdy z graczy rysuje po jednym haśle wybranym z dostępnych propozycji na początku swojej kolejki.',
              },
              {
                label: 'Odgadywanie na czacie',
                text: 'Pozostali gracze wpisują swoje typy na czacie. Nad polem rysowania widoczna jest długość hasła, a wraz z upływem czasu odsłaniane są pojedyncze litery jako podpowiedzi.',
              },
              {
                label: 'Zakaz liter i słów na rysunku',
                text: 'Hasło można przedstawiać wyłącznie za pomocą rysunku. Wpisywanie słów, liter czy podpowiedzi tekstowych bezpośrednio na płótnie jest niedozwolone.',
              },
              {
                label: 'Naliczanie punktów',
                text: 'Punkty zdobywają zarówno zgadujący (im szybciej padnie poprawna odpowiedź, tym więcej punktów), jak i rysujący (w zależności od tego, ilu graczy odgadnie jego hasło).',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'kinect-adventures',
    name: 'Kinect Adventures',
    order: 5,
    available: false,
    tagline: 'Szczegóły w przygotowaniu',
    heroImage: {
      src: '/img/2027/games/adventures/thumbnail.jpg',
      alt: 'Grafika gry Kinect Adventures',
    },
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
                text: 'Obowiązuje standardowa punktacja Sezonu 2027 - od 4 do 1 pkt zależnie od zajętego miejsca (1. miejsce - 4 pkt, 4. miejsce - 1 pkt).',
              },
              {
                label: 'Kolejność i osoba rozpoczynająca',
                text: 'Gracze siadają przy stole w kolejności aktualnego rankingu KKOL (1., 2., 3., 4. miejsce). Pierwszą partię rozpoczyna osoba z 1. miejscem w rankingu, a w każdej kolejnej partii rozpoczynający przesuwa się o jedno miejsce - w 2. partii zaczyna 2. miejsce w rankingu, w 4. partii 4. miejsce, a w 5. partii (przy 4 graczach) ponownie 1. miejsce.',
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
                text: 'Grę rozpoczyna wyznaczona w danej partii osoba startująca (zgodnie z rotacją opartą o ranking KKOL), a rozgrywka toczy się zgodnie z ruchem wskazówek zegara.',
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
