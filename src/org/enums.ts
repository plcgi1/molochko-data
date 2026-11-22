export enum POSITIONS {
  boss = 'boss',
  veterinarian = 'veterinarian',
  zootechnician = 'zootechnician',
  inseminator = 'inseminator',
}

// Species of a farm (org of type location). Settings that depend on the species live in
// settings.species.<species> of the root organization (ADR-0002)
export enum SPECIES_ENUM {
  cattle = 'cattle',
  goat = 'goat',
  sheep = 'sheep',
}
