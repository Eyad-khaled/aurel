import type { Photo } from "@/types";

/**
 * Curated Unsplash photography. Every id below was checked for availability and
 * for subject matter before it was added. Resizing happens in `lib/image-loader`.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

const photo = (id: string, alt: string): Photo => ({ src: u(id), alt });

export const IMAGES = {
  // Exteriors
  nightPavilion: photo("1600585153490-76fb20a32601", "Low modern house glowing at dusk across a dark lawn"),
  duskVilla: photo("1600585154340-be6161a56a0c", "Contemporary villa with timber and glass at dusk"),
  whiteVillaPool: photo("1600596542815-ffad4c1539a9", "White modernist villa beside a long swimming pool"),
  cantileverVilla: photo("1613490493576-7fde63acd811", "Cantilevered white villa above a reflecting pool"),
  palmVilla: photo("1613977257363-707ba9348227", "White villa with pool terrace in bright sun"),
  concreteHouse: photo("1600566753190-17f0baa2a6c3", "Concrete and timber house façade"),
  tropicalVilla: photo("1564013799919-ab600027ffc6", "Villa with pool framed by palm trees"),
  whiteCubeVilla: photo("1512917774080-9991f1c4c750", "Minimal white villa with glass walls"),
  terracedVilla: photo("1580587771525-78b9dba3b914", "Terraced modern villa with infinity pool"),
  courtyardHouse: photo("1600047509807-ba8f99d2cdde", "Modern house with stone and brick façade"),
  poolHouse: photo("1602343168117-bb8ffe3e2e9f", "Modern house with rectangular pool at golden hour"),
  blueHourHouse: photo("1600566753376-12c8ab7fb75b", "Timber-clad house lit at blue hour"),
  darkFacade: photo("1600585154526-990dced4db0d", "Dark slatted façade lit from within at night"),
  whiteMediterranean: photo("1523217582562-09d0def993a6", "White Mediterranean house with clean geometry"),
  cycladic: photo("1533104816931-20fa691ff6ca", "Whitewashed coastal architecture under a clear sky"),
  poolDeckSea: photo("1584132967334-10e028bd69f7", "Infinity pool deck overlooking the sea"),
  resortBlueHour: photo("1542314831-068cd1dbfeeb", "Beachfront residence and pool at blue hour"),
  resortNight: photo("1571896349842-33c89424de2d", "Illuminated pool terrace of a coastal residence"),
  palmsResort: photo("1551882547-ff40c63fe5fa", "Palm-lined pool court at sunset"),
  apartmentBlock: photo("1545324418-cc1a3fa10c00", "Contemporary residential building with balconies"),
  residentialTower: photo("1460317442991-0ec209397118", "Residential tower against a pale sky"),

  // Interiors
  livingStone: photo("1600607687939-ce8a6c25118c", "Open living room with stone floors and low sofas"),
  livingSculpted: photo("1618221195710-dd6b41faaea6", "Sculpted living room in warm neutral tones"),
  livingArches: photo("1600210491892-03d54c0aaf87", "Living room with arched windows and fireplace"),
  oceanStair: photo("1600573472550-8090b5e0745e", "Glass stair hall with a view to the water"),
  bedroomLuxe: photo("1616594039964-ae9021a400a0", "Luxurious bedroom with upholstered headboard"),
  bedroomDark: photo("1617104678098-de229db51175", "Dark, quiet bedroom with timber panelling"),
  bedroomLight: photo("1617098900591-3f90928e8c54", "Bright bedroom with linen bedding"),
  bathroomStone: photo("1600566752355-35792bedcfea", "Stone bathroom with freestanding bath"),
  kitchenIsland: photo("1600585152220-90363fe7e115", "Minimal kitchen with long marble island"),
  kitchenWhite: photo("1600607686527-6fb886090705", "White kitchen with integrated cabinetry"),
  openPlan: photo("1600585154084-4e5fe7c39198", "Open-plan living and dining space with timber ceiling"),
  poolView: photo("1600566753151-384129cf4e3e", "Living room opening onto a pool terrace"),
  loungeWarm: photo("1604014237800-1c9102c219da", "Warm lounge with layered textures"),
  diningRoom: photo("1617806118233-18e1de247200", "Dining room with sculptural pendant light"),
  livingGreen: photo("1615873968403-89e068629265", "Living room with deep green wall"),
  livingBright: photo("1600121848594-d8644e57abab", "Bright living room with tall windows"),
  livingLinen: photo("1616486338812-3dadae4b4ace", "Living room in linen and oak"),
  loungeView: photo("1600566753086-00f18fb6b3ea", "Lounge with full-height glazing"),
  suiteGrey: photo("1600607687644-c7171b42498f", "Grey master suite with view"),
  livingWhite: photo("1613545325278-f24b0cae1224", "Double-height white living room"),
  livingModern: photo("1600210492486-724fe5c67fb0", "Modern living room with designer furniture"),

  // Architecture details
  whiteGeometry: photo("1487958449943-2429e8be8625", "Abstract white architectural geometry"),
  towerAscent: photo("1511818966892-d7d671e672a2", "Glass towers seen from street level"),
  whiteModules: photo("1479839672679-a46483c0e7c8", "White modular façade"),
  glassCanyon: photo("1431576901776-e539bd916ba2", "Reflections between glass towers"),
  drafting: photo("1503387762-592deb58ef4e", "Architect drafting plans by hand"),
  skyscraperUp: photo("1486406146926-c627a92ad1ab", "Skyscraper façade looking upward"),

  // Places
  cairoCitadel: photo("1572252009286-268acec5ca0a", "Historic Cairo skyline of domes and minarets"),
  gizaPyramid: photo("1503177119275-0aa32b3a9368", "The Great Pyramid in desert light"),
  pyramidsDusk: photo("1539768942893-daf53e448371", "Pyramids of Giza at sunset"),
  coastSunset: photo("1507525428034-b723cf961d3e", "Mediterranean shoreline at sunset"),
  dubaiSkyline: photo("1512453979798-5ea266f8880c", "Dubai skyline at dusk"),
  dubaiMarina: photo("1526495124232-a04e1849168c", "Dubai Marina towers at night"),
  burjKhalifa: photo("1582672060674-bc2bd808a8b5", "The Burj Khalifa above Downtown Dubai"),
  dubaiTwist: photo("1597659840241-37e2b9c2f55f", "Twisting tower façade in Dubai"),
  londonThames: photo("1513635269975-59663e0ac1ad", "Aerial view of London along the Thames"),
  westminster: photo("1505761671935-60b3a7427bad", "Westminster and the Thames at dawn"),
  londonDusk: photo("1529655683826-aba9b3e77383", "London skyline at dusk"),

  // Portraits
  karim: photo("1519085360753-af0119f7cbe7", "Portrait of Karim Hassan"),
  layla: photo("1573496359142-b8d87734a5a2", "Portrait of Layla Mansour"),
  james: photo("1560250097-0b93528c311a", "Portrait of James Whitford"),
  nour: photo("1534528741775-53994a69daeb", "Portrait of Nour El-Sayed"),
  omar: photo("1507003211169-0a1dd7228f2d", "Portrait of Omar Farouk"),
  sofia: photo("1438761681033-6461ffad8d80", "Portrait of Sofia Lindqvist"),
} as const satisfies Record<string, Photo>;
