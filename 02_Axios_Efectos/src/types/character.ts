



export type CharacterT = {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: Origen,
  location: Location;
  image: string;
  episode: string[];
  url: string;
  created: string;
};
export type Origen ={
    name: string;
    url: string;
};
export type Location ={
    name: string;
    url: string;
};
