---
id: novastorm-media
name: "Novastorm Media"
also_known_as: []
kinds: ["animation", "video"]
extensions: ["fa", "fza", "mza", "flm"]
mime_types: []
platforms: ["DOS"]
developers: ["Psygnosis"]
first_released: "1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["reverse engineering"]
---

# Novastorm Media

Films, animations and sounds from the game Novastorm by Psygnosis. Its pictures and sprites are [another format](../n/novastorm-sprites-and-pictures.md) built from the same kind of blocks.

## How to recognise it

Sound films begin with `SHED`, with `PCFM` at offset 16. Animations without sound begin with `PCFM`, with `SPAL` at offset 14 (TrID).

## Versions and variants

| Extension | What it is |
|---|---|
| `.fa`, `.fza`, `.mza` | film with sound |
| `.flm` | animation without sound |

Some files hold only a sound.

## What opens it

No open reader was found.

## Documentation

- [MultimediaWiki: Novastorm Media](https://wiki.multimedia.cx/index.php/Novastorm_Media)

## Samples

- <http://samples.mplayerhq.hu/game-formats/novastorm-media/> (from MultimediaWiki; not opened)

## Original software

None found yet.

## Related formats

- [Novastorm sprites and pictures](../n/novastorm-sprites-and-pictures.md)

## Technical specification

A row of blocks: four letters, the length of the data (4 bytes, low byte first) and the data.

| Block | Contents |
|---|---|
| `SHED` | about the sound, with the size of a piece of sound at its byte 4 |
| `PCFM` | number of frames (2 bytes) and 4 bytes not known |
| `SPAL` | VGA palette, 6 bits for each colour part |
| `SAMP` | sound, 8-bit |
| `FRAM` | one packed frame |
| `EOFL` | the end |

MultimediaWiki guesses about 14 frames each second, from the length of the pieces of sound. The packing of the frames is not described.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://wiki.multimedia.cx/index.php/Novastorm_Media> (the game is from 1994)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Novastorm Media video` (383 files), `Novastorm Media animation`
