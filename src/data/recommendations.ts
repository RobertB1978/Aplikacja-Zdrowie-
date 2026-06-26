import { Place, Category } from '../types';

export const routeRecommendations: Partial<Place>[] = [
  {
    name: 'Wiedeń (Austria)',
    description: 'Idealny przystanek na trasie. Warto zobaczyć Pałac Schönbrunn, Katedrę św. Szczepana lub wesołe miasteczko Prater.',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/viqHhYVq3i1u8XZi7',
    latitude: 48.2082,
    longitude: 16.3738
  },
  {
    name: 'Graz (Austria)',
    description: 'Drugie co do wielkości miasto Austrii ze wspaniałym Starym Miastem wpisanym na listę UNESCO i wzgórzem zamkowym Schlossberg.',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/i1H5XZtK8XG8Z1H98',
    latitude: 47.0707,
    longitude: 15.4395
  },
  {
    name: 'Ołomuniec (Czechy)',
    description: 'Historyczne serce Moraw. Przepiękny rynek i Kolumna Trójcy Przenajświętszej to obowiązkowe punkty podczas przejazdu.',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/8XZi7viqHhYVq3i1u',
    latitude: 49.5938,
    longitude: 17.2509
  },
  {
    name: 'Brno (Czechy)',
    description: 'Kolejny świetny przystanek. Warto zobaczyć Zamek Špilberk lub pobliskie jaskinie Morawskiego Krasu.',
    category: 'Atrakcja',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/q3i1u8XZi7viqHhYV',
    latitude: 49.1951,
    longitude: 16.6068
  },
  {
    name: 'Jezioro Wörthersee (Austria)',
    description: 'Piękne, ciepłe alpejskie jezioro położone zaraz przy autostradzie na południu Austrii. Idealne na krótką przerwę i kawę z widokiem.',
    category: 'Natura',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/8XZi7viqHhYVq3i11',
    latitude: 46.6228,
    longitude: 14.1328
  }
];

export const localRecommendations: Partial<Place>[] = [
  {
    name: 'Wenecja',
    description: 'Klasyk w odległości 45 km. Rejs tramwajem wodnym (vaporetto) na Plac św. Marka i spacer wzdłuż kanałów.',
    category: 'Atrakcja',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/1',
    latitude: 45.4408,
    longitude: 12.3155
  },
  {
    name: 'Padwa',
    description: 'Ok. 80 km. Bazylika św. Antoniego i ogromny plac Prato della Valle. Mniej turystów niż w Wenecji, a równie urokliwie.',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/2',
    latitude: 45.4064,
    longitude: 11.8768
  },
  {
    name: 'Werona',
    description: 'Ok. 160 km stąd. Miasto Romeo i Julii – zobacz słynny balkon i rzymski amfiteatr (Arena di Verona).',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/3',
    latitude: 45.4384,
    longitude: 10.9916
  },
  {
    name: 'Jezioro Garda (Sirmione)',
    description: 'Ok. 180 km. Przepiękne widoki, Zamek Scaligerów, urokliwe knajpki. Niedaleko znajduje się również Gardaland (świetne dla dzieci).',
    category: 'Natura',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/4',
    latitude: 45.4925,
    longitude: 10.6083
  },
  {
    name: 'Dolomity (np. Cortina d\'Ampezzo)',
    description: 'Ok. 160 km w kierunku północnym. Spektakularne wapienne szczyty – idealne na jednodniową, górską wycieczkę samochodową.',
    category: 'Natura',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/5',
    latitude: 46.5405,
    longitude: 12.1357
  },
  {
    name: 'Triest',
    description: 'Ok. 140 km. Zamek Miramare położony na klifie, wspaniałe nadmorskie kawiarnie na Piazza Unità d\'Italia.',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/6',
    latitude: 45.6495,
    longitude: 13.7768
  }
];
