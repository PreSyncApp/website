// The songs shown on the site. To change one, put its cover in src/assets/art/ and edit its line.
import fille from '../assets/art/fille.jpg'
import melo from '../assets/art/melo.jpg'
import naomi from '../assets/art/naomi.jpg'
import petunias from '../assets/art/petunias.jpg'
import piano from '../assets/art/piano.jpg'
import raws from '../assets/art/raws.jpg'
import yeat from '../assets/art/yeat.jpg'
// `at` and `len` are milliseconds. `by` is a mark from marks.json, `light` the glow behind the cover.
const song = (title: string, artist: string, album: string, at: number, len: number, art: ImageMetadata, by = 'spotify', on = 'Spotify', light = '') => ({ title, artist, album, at, len, art, by, on, light })

export const raws4 = song('4 Raws', 'EsDeeKid', 'Rebel', 52000, 146667, raws)
export const flowers = song('Pétunias', 'Werenoi', 'Pyramide', 71000, 210248, petunias, 'applemusic', 'Apple Music')
export const naomiCampbell = song('Naomi Campbell', 'Bouss', 'J’peux pas reculer', 47000, 161280, naomi)
/** The list in the Music section. */
export const playlist = [
  song('Piano', 'Werenoi & GIMS', 'Piano', 64000, 173538, piano, 'spotify', 'Spotify', '#7d76b8'),
  song('Made It On Our Own', 'Yeat & EsDeeKid', 'Made It On Our Own', 41000, 169091, yeat, 'applemusic', 'Apple Music', '#c4cbe0'),
  song('Fille à Papa', 'Vacra & La Rvfleuze', 'Fille à Papa', 88000, 169587, fille, 'deezer', 'Deezer', '#e58bab'),
  song('Mélo Décalé', 'Tiakola', 'Mélo Décalé', 35000, 156067, melo, 'tidal', 'TIDAL', '#e6b800'),
]
