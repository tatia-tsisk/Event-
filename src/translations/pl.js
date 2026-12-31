export default {
  pageTitle: 'Smart Work Forum 2027: AI w pracy',
  languageSwitcher: 'Język',
  close: 'Zamknij',
  hero: {
    tagline: 'Jeden dzień prawdziwych przykładów z firm, które na co dzień korzystają z AI.',
    date: 'Czwartek, 22 kwietnia 2027',
    location: 'Vistula Conference Center, Kraków',
    register: 'Zarejestruj się',
  },
  countdown: {
    label: 'Czas do rozpoczęcia wydarzenia',
    started: 'Wydarzenie się rozpoczęło!',
    days: { one: 'Dzień', few: 'Dni', many: 'Dni', other: 'Dnia' },
    hours: { one: 'Godzina', few: 'Godziny', many: 'Godzin', other: 'Godziny' },
    minutes: { one: 'Minuta', few: 'Minuty', many: 'Minut', other: 'Minuty' },
    seconds: { one: 'Sekunda', few: 'Sekundy', many: 'Sekund', other: 'Sekundy' },
  },
  spotsLeft: {
    one: (n) => `Zostało tylko ${n} miejsce`,
    few: (n) => `Zostały tylko ${n} miejsca`,
    many: (n) => `Zostało tylko ${n} miejsc`,
    other: (n) => `Zostało tylko ${n} miejsca`,
  },
  about: {
    title: 'O wydarzeniu',
    paragraphs: [
      'Smart Work Forum to jednodniowe wydarzenie o korzystaniu z AI w pracy: co pomaga, ile kosztuje i czego unikać. Prelegenci z handlu, bankowości i logistyki opowiadają o własnych projektach, także o popełnionych błędach.',
      'Zapraszamy menedżerów, analityków, właścicieli produktów i wszystkich, których ciekawi AI. Wiedza techniczna nie jest potrzebna.',
    ],
  },
  program: {
    title: 'Program',
    sessions: [
      {
        title: 'Rejestracja i kawa',
        details: 'Odbierz identyfikator i poznaj innych gości przed rozpoczęciem prelekcji.',
      },
      {
        title: 'Gdzie AI się opłaca, a gdzie nie',
        details: 'Anna Kowalska porównuje pięć firmowych projektów i korzyści z każdego z nich.',
      },
      {
        title: 'Szybsze odpowiedzi dla klientów dzięki asystentowi AI',
        details: 'Marek Zielinski pokazuje, jak zespół wsparcia w banku krok po kroku wdrożył AI.',
      },
      {
        title: 'Warsztat: Znajdź swój pierwszy projekt AI',
        details: 'Sofia Marchetti pomaga wybrać jedno zadanie z Twojej pracy i zaplanować małą próbę.',
      },
      {
        title: 'Panel: Odpowiedzialne korzystanie z AI',
        details: 'James Whitfield i pozostali prelegenci rozmawiają o prywatności, uczciwości i Waszych pytaniach.',
      },
    ],
  },
  speakers: {
    title: 'Prelegenci',
    more: (name) => `Więcej informacji: ${name}`,
    profile: (name, site) => `${name} w serwisie ${site}`,
    talks: 'Wystąpienia na tym wydarzeniu',
    people: {
      anna: {
        role: 'Dyrektor ds. strategii AI, Brightwell Retail',
        bio: 'Decyduje, które pomysły na AI dostają budżet, i zatrzymuje te, które się nie sprawdzają.',
        fullBio:
          'Anna pracuje w handlu od 12 lat: najpierw w zarządzaniu sklepami, a teraz na czele strategii AI. Z 30 sprawdzonych pomysłów dziewięć jest nadal w użyciu, a pozostałe 21 dało cenniejsze lekcje.',
      },
      marek: {
        role: 'Szef obsługi klienta, Odra Bank',
        bio: 'Kieruje 200-osobowym zespołem wsparcia, który codziennie pracuje z asystentem AI.',
        fullBio:
          'Marek zna obsługę klienta od pierwszej odebranej rozmowy, a dziś kieruje całym działem. Zespół wdrażał asystenta AI stopniowo, po jednym rodzaju pytań, a każdą reklamacją nadal zajmuje się człowiek.',
      },
      sofia: {
        role: 'Lider ds. innowacji, Transvia Logistics',
        bio: 'Prowadzi praktyczne warsztaty, dzięki którym zespoły sprawdzają pomysł w dwa tygodnie.',
        fullBio:
          'Sofia pracuje z zespołami magazynu, planowania i finansów, zamieniając codzienne problemy w małe eksperymenty. Każdy z nich ma dwa tygodnie, jeden cel i jasną decyzję na koniec.',
      },
      james: {
        role: 'Doradca ds. etyki AI, Clearpath Consulting',
        bio: 'Pomaga firmom ustalać jasne i praktyczne zasady bezpiecznego korzystania z AI.',
        fullBio:
          'James ma wykształcenie prawnicze i doradza firmom w sprawach prywatności i uczciwości w AI. Pisze zasady, które mieszczą się na jednej stronie, żeby ludzie naprawdę je czytali.',
      },
    },
  },
  gallery: {
    title: 'Zdjęcia z poprzednich wydarzeń',
    enlarge: (caption) => `Powiększ zdjęcie: ${caption}`,
    previous: 'Poprzednie zdjęcie',
    next: 'Następne zdjęcie',
    captions: [
      'Światła na głównej scenie',
      'Rozmowa przy kawie',
      'Notatki podczas prelekcji',
      'Goście przy oknach',
      'Przerwa na kawę',
      'Praca na laptopie podczas warsztatu',
    ],
  },
  faq: {
    title: 'Pytania i odpowiedzi',
    items: [
      {
        question: 'Czy potrzebuję wiedzy technicznej?',
        answer: 'Nie. Prelekcje są prowadzone prostym językiem i opierają się na codziennych przykładach z firm.',
      },
      {
        question: 'Ile kosztuje udział?',
        answer: 'Udział jest bezpłatny, ale liczba miejsc jest ograniczona, dlatego prosimy o wcześniejszą rejestrację.',
      },
      {
        question: 'W jakim języku odbywa się wydarzenie?',
        answer: 'Wszystkie prelekcje i warsztat odbywają się po angielsku.',
      },
      {
        question: 'Czy zapewniacie jedzenie?',
        answer: 'Tak. Zapewniamy kawę, przekąski i lunch, także w wersji wegetariańskiej i wegańskiej.',
      },
      {
        question: 'Czy muszę zabrać laptopa?',
        answer: 'Przyda się na popołudniowym warsztacie, ale notes i długopis też wystarczą.',
      },
    ],
  },
  venue: {
    title: 'Jak do nas trafić',
    openMap: 'Otwórz w Mapach Google',
    mapTitle: 'Mapa okolicy wydarzenia',
  },
  registration: {
    title: 'Rejestracja',
    fields: { fullName: 'Imię i nazwisko', email: 'E-mail', company: 'Firma' },
    submit: 'Zakończ rejestrację',
    errors: {
      nameRequired: 'Podaj imię i nazwisko.',
      emailRequired: 'Podaj adres e-mail.',
      emailInvalid: 'Podaj poprawny adres e-mail, na przykład name@example.com.',
      companyRequired: 'Podaj nazwę firmy.',
    },
    successTitle: 'Rejestracja zakończona!',
    successText: (name, eventName) => `Dziękujemy, ${name}. Do zobaczenia na ${eventName}.`,
  },
  share: {
    title: 'Udostępnij wydarzenie',
    on: (site) => `Udostępnij w serwisie ${site}`,
  },
}
