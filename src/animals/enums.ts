export enum ANIMAL_GENDER_ENUM {
  cow = 'cow',
  bull = 'bull',
}

export enum ANIMAL_STATUS_ENUM {
  heifer = 'heifer', // Телка
  bred = 'bred', // Осемененная
  pregnant = 'pregnant', // Стельная
  open = 'open', // Яловая
  fresh = 'fresh', // Новотельная
  dry = 'dry', // Сухостой
  lateDry = 'lateDry', // Поздний Сухостой
  dnb = 'dnb', // Брак
  sold = 'sold', // Продана
  died = 'died', // Сдохла
  theft = 'theft', // Кража
  transferout = 'transferout', // выбыла
}

export enum BULL_STATUS_ENUM {
  sold = 'sold',
  bull = 'bull',
  died = 'died',
}

export enum COW_STATUS_ENUM {
  heifer = 'heifer', // Телка
  bred = 'bred', // Осемененная
  pregnant = 'pregnant', // Стельная
  open = 'open', // Яловая
  fresh = 'fresh', // Новотельная
  dry = 'dry', // Сухостой
  lateDry = 'lateDry', // Поздний сухостой
  dnb = 'dnb', // Брак
  sold = 'sold', // Продана
  died = 'died', // Сдохла
  theft = 'theft', // Кража
  transferout = 'transferout', // выбыла
  estrous = 'estrous', // охота
}

// Stage of life of a female animal, species-neutral; labels per species live in the frontend i18n
// (cattle: calf, heifer, pregnant heifer, first-calf cow, cow). Males have no stage
export enum AGE_STATUS_ENUM {
  young = 'young',
  maiden = 'maiden',
  pregnantMaiden = 'pregnantMaiden',
  primiparous = 'primiparous',
  multiparous = 'multiparous',
}
