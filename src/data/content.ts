export interface Noticia {
  id: string;
  title: string;
  image: string;
  description: string;
  name: string;
  date: string;
}

export interface Jugador {
  nickname: string;
  team: string;
  image: string;
  subtitle?: string;
  range?: string;
}

export interface Evento {
  type: 'partido' | 'titular';
  date: string;
  hour: string;
  title: string;
  stream?: string;
  t1logo?: string;
  t1name?: string;
  t1score?: string;
  t2logo?: string;
  t2name?: string;
  t2score?: string;
}

export interface Clip {
  url: string;
  text: string;
}

export const noticias: Noticia[] = [
  {
    id: '2',
    title: 'Abyss 3 - Zero Kills 0 - la gravedad nos gana la partida',
    image: '/img/fondo.jpg',
    description: 'En nuestro último partido en Abyss, Zero Kills descubrió que el suelo no cubre todo el mapa. Tres caídas al vacío después, perdimos la partida y la poca dignidad que nos quedaba.\n\nLa estrategia era ganar, pero parece que nuestro puto GPS tenía otros planes. El rival hizo su trabajo; nosotros también, si el trabajo era comprobar que la gravedad sigue funcionando.\n\nLa próxima vez intentaremos una táctica revolucionaria: mirar por dónde caminamos.',
    name: 'Zero Kills Esports',
    date: '02/12/2026',
  },
  {
    id: '1',
    title: 'Zero Kills vuelve y busca una nueva integrante',
    image: '/img/fondo.jpg',
    description: '¡Zero Kills ha vuelto! Después de cinco años, el equipo revive con las mismas ganas de disfrutar de Valorant, competir y seguir mejorando juntos.\n\nPara esta nueva etapa buscamos una nueva integrante que quiera formar parte del equipo, compartir nuestra pasión por el juego y crecer con nosotros.\n\nSi te interesa unirte, ponte en contacto con nosotros a través de nuestras redes sociales. ¡Te esperamos!',
    name: 'Zero Kills Esports',
    date: '02/12/2026',
  },
];
export const jugadores: Jugador[] = [
  { nickname: 'Scripted', team: 'Zero Kills', image: '/img/default-player.jpg', subtitle: 'IGL' },
  { nickname: 'Raichkelly', team: 'Zero Kills', image: '/img/default-player.jpg', subtitle: 'Duelista' },
  { nickname: 'Pyrogeno', team: 'Zero Kills', image: '/img/default-player.jpg', subtitle: 'Iniciador' },
  { nickname: 'xShadow', team: 'Zero Kills', image: '/img/default-player.jpg', subtitle: 'Jugador creativo' },
];
export const calendario: Evento[] = [
  { type: 'titular', date: 'Domingo', hour: '', title: 'Premier' },
];
export const clips: Clip[] = [];

export function noticiaUrl(noticia: Noticia): string {
  return `/noticia/${encodeURIComponent(noticia.id)}/${encodeURIComponent(noticia.title)}`;
}
