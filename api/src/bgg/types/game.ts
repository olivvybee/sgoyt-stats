interface BGGGameName {
  value: string;
  type: 'primary' | 'alternate';
  sortindex: number;
}

interface BGGGameLink {
  id: number;
  value: string;
  inbound: boolean;
  type:
    | 'boardgamecategory'
    | 'boardgamemechanic'
    | 'boardgamefamily'
    | 'boardgameexpansion'
    | 'boardgameaccessory'
    | 'boardgamecompilation'
    | 'boardgamedesigner'
    | 'boardgameartist'
    | 'boardgamepublisher';
}

interface BGGGame {
  id: number;
  type: string;
  thumbnail: string;
  image: string;
  name: BGGGameName[];
  description: string;
  yearpublished: {
    value: number;
  };
  minplayers: {
    value: number;
  };
  maxplayers: {
    value: number;
  };
  playingtime: {
    value: number;
  };
  minplaytime: {
    value: number;
  };
  maxplaytime: {
    value: number;
  };
  minage: {
    value: number;
  };
  link: BGGGameLink[];
}

interface BGGGamesApiResponse {
  items: {
    item: BGGGame[];
  };
}
