// Photographs used on the site, all from Wikimedia Commons under free licences.
// CC BY and CC BY-SA require the credit and licence link to be shown with the image.

export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export const photos = {
  steelPour: {
    src: '/assets/images/photos/steel-making-pour.jpg',
    width: 1920,
    height: 2560,
    alt: 'A steelworker in a hard hat watching liquid iron being poured from a ladle, sparks flying',
    caption: 'Pouring liquid iron for steelmaking',
    author: 'Swapnil199',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Steel_making.jpg',
  },
  rourkelaSms: {
    src: '/assets/images/photos/rourkela-steel-melting-shop.jpg',
    width: 1920,
    height: 1280,
    alt: 'Steel Melting Shop II at Rourkela Steel Plant, Odisha, at dusk',
    caption: 'Steel Melting Shop II, Rourkela Steel Plant, Odisha',
    author: 'Sidharthkochar',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:SMS_RSP_ROURKELA.JPG',
  },
  oreWashing: {
    src: '/assets/images/photos/iron-ore-washing-odisha.jpg',
    width: 1920,
    height: 1477,
    alt: 'Iron ore stockpiles, a stacker-reclaimer and an ore washing plant in Odisha',
    caption: 'Washing mined iron ore in Odisha',
    author: 'Peter Craven',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Washing_Iron_Ore_in_Orissa_India.jpg',
  },
  pearlite: {
    src: '/assets/images/photos/pearlite-micrograph.jpg',
    width: 1539,
    height: 1600,
    alt: 'Electron micrograph of lamellar pearlite in eutectoid steel',
    caption: 'Lamellar pearlite in 0.8% carbon steel, SEM micrograph',
    author: 'Edward Pleshakov',
    license: 'Public domain',
    licenseUrl: '',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pearlite1.jpg',
  },
} satisfies Record<string, Photo>;
