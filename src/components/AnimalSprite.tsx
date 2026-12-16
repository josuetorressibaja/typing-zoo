import React from 'react';
import { AnimalId } from '../types';
import { OUTLINE, PixelArt, PixelGrid, WHITE, YELLOW } from './PixelArt';

/**
 * Chibi pixel-art sprites (`shapeRendering="crispEdges"`): big heads, small bodies,
 * a dark outline and at most four colors per animal.
 *
 * Each grid is 16x16 logical pixels. Every letter in a row is a key of that animal's
 * palette, and '.' is transparent. Locked animals (`monoOnly`) render as a plain
 * silhouette in the theme's pixel ink.
 */
export const PIXEL_GRIDS: Record<AnimalId, PixelGrid> = {
  // T-Rex: charcoal body with a big boxy head, a square white eye, a tiny arm and two standing legs
  dino: {
    palette: { K: OUTLINE, D: '#5b5b63', W: WHITE },
    rows: [
      '.......KKKKKKKK.',
      '......KDDDDDDDDK',
      '......KDWDDDDDDK',
      '......KDDDDDDDDK',
      '......KDDDDDDDDK',
      '......KDDDDKKKKK',
      '......KDDDDDDDK.',
      'K....KDDDDKKKK..',
      'KK..KDDDDDK.....',
      'KDKKDDDDDDKKK...',
      'KDDDDDDDDDDDK...',
      '.KDDDDDDDDKDK...',
      '..KKDDDKDDKKK...',
      '....KDK.KDK.....',
      '....KDDKKDDK....',
      '....KKKKKKKK....',
    ],
  },

  // Turtle: teal hex shell with a white rim, green head and legs
  turtle: {
    palette: { K: OUTLINE, S: '#2a9d8f', G: '#5cb85c', W: WHITE },
    rows: [
      '................',
      '................',
      '................',
      '...........KKKK.',
      '...KKKKKK.KGGGGK',
      '..KSKSSKSKKGGKGK',
      '.KKKSKKSKKKGGKGK',
      '.KSSKSSKSSKGGGGK',
      '.KSSKSSKSSKGGGGK',
      '.KKKSKKSKKKGGGK.',
      'KWWWWWWWWWWKKK..',
      '.KKKKKKKKKK.....',
      '.KGGK..KGGK.....',
      '.KGGK..KGGK.....',
      '.KKKK..KKKK.....',
      '................',
    ],
  },

  // Toucan: black plumage, white face and belly, orange and yellow beak
  toucan: {
    palette: { K: OUTLINE, W: WHITE, O: '#e4572e', Y: YELLOW },
    rows: [
      '................',
      '.K.KKKKK........',
      'KKKKKWWWKKKKKK..',
      '.KKKWWKWKYYYOOK.',
      '.KKWWWKWKYYYYOKK',
      '.KKWWWWWKOOOOOKK',
      '.KKWWWWWKKKKKKK.',
      '..KKWWWWKK......',
      '.KKWWWWWWKK.....',
      'KKKWWWWWWKKK....',
      'KKKWWWWWWKKK....',
      '.KKWWWWWWKK.....',
      '..KKWWWWKK......',
      '...KKKKKK.......',
      '...YY..YY.......',
      '................',
    ],
  },

  // Kangaroo: orange fur with a cream muzzle and belly
  kangaroo: {
    palette: { K: OUTLINE, O: '#e08a3c', C: '#fbe3c4' },
    rows: [
      '.....KK..KK.....',
      '....KOK..KOK....',
      '....KCOKKOCK....',
      '...KOOOOOOOOK...',
      '...KOKOOOOKOK...',
      '...KOKOOOOKOK...',
      '...KOOOKKOOOK...',
      '....KOOCCOOK....',
      '.....KOOOOK.....',
      '....KOOCCOOK....',
      '....KOKCCKOK....',
      '....KOOKKOOK....',
      'KK..KKKCCKKK....',
      'KOKKKOOCCOOK....',
      '.KOKOOKKKKOOK...',
      '..KKKKK..KKKK...',
    ],
  },

  // Tux: a sitting Linux-style penguin with a black body, white belly and yellow beak and feet
  penguin: {
    palette: { K: OUTLINE, W: WHITE, Y: YELLOW, O: '#e08a3c' },
    rows: [
      '....KKKKKKKK....',
      '...KKKKKKKKKK...',
      '...KKWWKKWWKK...',
      '...KKWKKKKWKK...',
      '...KKKYYYYKKK...',
      '...KKYYYYYYKK...',
      '...KKKOOOOKKK...',
      '..KKKWWWWWWKKK..',
      '.KKKWWWWWWWWKKK.',
      '.KKWWWWWWWWWWKK.',
      'KKKWWWWWWWWWWKKK',
      'KKKWWWWWWWWWWKKK',
      'KKYKWWWWWWWWKYYK',
      'KYYYKKWWWWKKYYYK',
      'KYYYYYKKKKYYYYYK',
      '.KKKKKK..KKKKKK.',
    ],
  },

  // Lion: golden face and body inside a red mane
  lion: {
    palette: { K: OUTLINE, Y: YELLOW, R: '#c8412d', W: WHITE },
    rows: [
      '..KKK......KKK..',
      '.KYYYKKKKKKYYYK.',
      '.KRRRRRRRRRRRRK.',
      'KRRRYYYYYYYYRRRK',
      'KRRYYYYYYYYYYRRK',
      'KRRYKYYYYYYKYRRK',
      'KRRYKYYYYYYKYRRK',
      'KRRYYYWKKWYYYRRK',
      'KRRYYWWWWWWYYRRK',
      '.KRRYYWWWWYYRRK.',
      '.KRRRYYYYYYRRRK.',
      '..KRRRRRRRRRRK..',
      '...KYYYYYYYYK...',
      '...KYYKYYKYYK...',
      '...KYYKYYKYYK...',
      '...KKKKKKKKKK...',
    ],
  },

  // Owl: brown feathers, big white eyes and belly, yellow beak and feet
  owl: {
    palette: { K: OUTLINE, B: '#6b4a3a', W: '#f9efcd', Y: YELLOW },
    rows: [
      '................',
      '..KK........KK..',
      '..KBKKKKKKKKBK..',
      '..KBBBBBBBBBBK..',
      '.KBBWWBBBBWWBBK.',
      '.KBWWKWBBWKWWBK.',
      '.KBWWKWYYWKWWBK.',
      '.KBBWWBYYBWWBBK.',
      'KBBBBBBBBBBBBBBK',
      'KBBBBWWWWWWBBBBK',
      'KBBBWBWBBWBWBBBK',
      '.KBBWWBWWBWWBBK.',
      '..KBBWWWWWWBBK..',
      '...KKKKKKKKKK...',
      '....YYY..YYY....',
      '................',
    ],
  },

  // Cheetah: the Lion's speedy cousin, golden spotted fur and tear marks
  cheetah: {
    palette: { K: OUTLINE, O: '#e8a93c', C: '#fbe3c4' },
    rows: [
      '................',
      '..KK........KK..',
      '.KOCK.KKKK.KCOK.',
      '.KOOOKOOOOKOOOK.',
      '.KKOOOOOOOOOOKK.',
      '.KOOOKOOOOKOOOK.',
      '.KOKOKOOOOKOKOK.',
      '.KOOOOKCCKOOOOK.',
      '.KKOOKCKKCKOOKK.',
      '.KOOKCCCCCCKOOK.',
      '..KOOOCCCCOOOK..',
      '...KKOOOOOOKK...',
      '...KOOCCCCOOK...',
      '...KOKCCCCKOK...',
      '...KOOKCCKOOK...',
      '...KKKKKKKKKK...',
    ],
  },
  // Zebra: striped face and body with a gray muzzle
  zebra: {
    palette: { K: OUTLINE, W: WHITE, D: '#5b5b63' },
    rows: [
      '..KK...KK...KK..',
      '.KWWK.KKKK.KWWK.',
      '.KWWKKKKKKKKWWK.',
      '..KKKWKWWKWKKK..',
      '...KWKWWWWKWK...',
      '...KWKWWWWKWK...',
      '...KKWWWWWWKK...',
      '...KWDDDDDDWK...',
      '....KDKDDKDK....',
      '....KKKKKKKK....',
      '...KWWKKKKWWK...',
      '...KKKWWWWKKK...',
      '...KWWKKKKWWK...',
      '...KKKWWWWKKK...',
      '...KWKKKKKKWK...',
      '...KKK....KKK...',
    ],
  },
  // Crocodile: front view with eyes on top and a toothy grin
  crocodile: {
    palette: { K: OUTLINE, W: WHITE, G: '#5cb85c', L: '#b5dd7a' },
    rows: [
      '................',
      '..KKKK....KKKK..',
      '.KGWKGKKKKGKWGK.',
      '.KGGGGGGGGGGGGK.',
      'KGGGGGGGGGGGGGGK',
      'KGGGGKGGGGKGGGGK',
      'KGGGGGGGGGGGGGGK',
      'KGKGWGWGGWGWGKGK',
      'KGGKKKKKKKKKKGGK',
      '.KGGLLLLLLLLGGK.',
      '..KKKLLLLLLKKK..',
      '.KGKGLLLLLLGKGK.',
      'KGGKGLLLLLLGKGGK',
      '.KKKGLLLLLLGKKK.',
      '...KGGKKKKGGK...',
      '...KKK....KKK...',
    ],
  },
  // Bear: brown fur, round ears and a light muzzle
  bear: {
    palette: { K: OUTLINE, B: '#8a5a3b', C: '#d9a877' },
    rows: [
      '................',
      '..KKK......KKK..',
      '.KBCBK....KBCBK.',
      '.KBBBKKKKKKBBBK.',
      'KBBBBBBBBBBBBBBK',
      'KBBBBBBBBBBBBBBK',
      'KBBBKBBBBBBKBBBK',
      'KBBBKBBBBBBKBBBK',
      'KBBBBBCCCCBBBBBK',
      'KBBBBCCKKCCBBBBK',
      '.KBBBCCCCCCBBBK.',
      '..KBBBCCCCBBBK..',
      '..KKBBBBBBBBKK..',
      '.KBBKCCCCCCKBBK.',
      '.KBBKCCCCCCKBBK.',
      '..KKKKKKKKKKKK..',
    ],
  },
  // Hippo: lilac body with a big pink muzzle and little tusks
  hippo: {
    palette: { K: OUTLINE, W: WHITE, P: '#f4b6c8', H: '#9b8bc4' },
    rows: [
      '................',
      '...KK......KK...',
      '..KHHK....KHHK..',
      '..KPHKKKKKKHPK..',
      '.KHHHHHHHHHHHHK.',
      '.KHHHKHHHHKHHHK.',
      '.KHHHKHHHHKHHHK.',
      '.KHHPPPHHPPPHHK.',
      'KPPPPKPPPPKPPPPK',
      'KPPKPPPPPPPPKPPK',
      'KPPKKKKKKKKKKPPK',
      'KPPPWPPPPPPWPPPK',
      '.KKPPPPPPPPPPKK.',
      '...KHHHHHHHHK...',
      '..KHHKHHHHKHHK..',
      '..KKKKKKKKKKKK..',
    ],
  },
  // Panda: the bear's black-and-white cousin, a secret for whoever opens the sprite editor
  panda: {
    palette: { K: OUTLINE, W: WHITE, D: '#4a4a52' },
    rows: [
      '................',
      '..KKK......KKK..',
      '.KDDDK....KDDDK.',
      '.KDDDKKKKKKDDDK.',
      'KWWWWWWWWWWWWWWK',
      'KWWWDDWWWWDDWWWK',
      'KWWDWDWWWWDWDWWK',
      'KWWDWDWWWWDWDWWK',
      'KWWDDDWWWWDDDWWK',
      'KWWWWWWKKWWWWWWK',
      '.KWWWWWWWWWWWWK.',
      '..KWWWWWWWWWWK..',
      '..KKDDDDDDDDKK..',
      '.KDDKWWWWWWKDDK.',
      '.KDDKWWWWWWKDDK.',
      '..KKKKKKKKKKKK..',
    ],
  },
};

export const AnimalMapGraphic: React.FC<{ animal: AnimalId; monoOnly?: boolean }> = ({
  animal,
  monoOnly = false,
}) => (
  // 16 * 2.6 = 41.6px crisp sprite centered at (0, 0)
  <PixelArt
    grid={PIXEL_GRIDS[animal] ?? PIXEL_GRIDS.turtle}
    x={-21}
    y={-20}
    px={2.6}
    mono={monoOnly ? 'var(--pixel-ink)' : undefined}
  />
);

export const AnimalAvatarSvg: React.FC<{
  animal: AnimalId;
  size?: number;
  monoOnly?: boolean;
}> = ({ animal, size = 42, monoOnly = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="-24 -23 48 46"
    shapeRendering="crispEdges"
    aria-hidden="true"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <AnimalMapGraphic animal={animal} monoOnly={monoOnly} />
  </svg>
);
