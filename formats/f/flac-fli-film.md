---
id: flac-fli-film
name: "FLI film with sound (FLAC)"
also_known_as: ["FLAC animation"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "~1995"
date_basis: "estimate: the years of the two advertised games, 1994 and 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "extension", "samples", "original software"]
---

# FLI film with sound (FLAC)

A film with the frames of FLC and sound between them. Advertising films of the games Bureau 13 and Hell: A Cyberpunk Thriller are stored in it. It has nothing to do with the sound format of the same name.

## How to recognise it

The file starts with the letters `FLAC` and a 0. A sound file of the other FLAC format starts with `fLaC`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/flac.rs`: a reader

## Samples

None recorded yet.

## Original software

The disc that holds the advertising films was not found. The games they are about, DOS; no `FLAC` film was seen in their file lists:

- [Bureau 13, demo](https://archive.org/details/B13DEMO), 1995
- [Bureau 13](https://archive.org/details/bureau-13_202110)
- [Bureau 13](https://archive.org/details/msdos_Bureau_13_1995), 1995, runs in the browser
- [Hell: A Cyberpunk Thriller, revision 1](https://archive.org/details/hell-a-cyberpunk-thriller-usa-rev-1), December 1994
- [Hell: A Cyberpunk Thriller](https://archive.org/details/msdos_Hell_-_A_Cyberpunk_Thriller_1994), 1994, runs in the browser

None of them was opened for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) describes the frames.
- [Films of Bureau 13](../b/bureau-13-video.md) is the kind of film inside that game.

## Technical specification

Numbers have the low byte first. The file starts with `FLAC`, a 0 and 27 unknown bytes. From offset 32 on blocks follow. Each has a head of 10 bytes: kind, size, and three numbers a, b, c, 2 bytes each.

| Kind | Meaning |
|---|---|
| 1 | end |
| 2 | sound: a is the number of samples in a second. Size bytes follow, 8 bits without a sign, one channel |
| 3 | more sound, size bytes |
| 4 | frame with new measures: size is the height and a the width. The old picture is cleared to colour 0. An FLC frame follows |
| 5 | an FLC frame follows |
| 6 | nothing follows |
| 8 | music (MIDI), size + a bytes |

An FLC frame starts with its own size (4 bytes, counted from here) and the kind 0xF1FA. It is described in [FLI / FLC (Autodesk Animator)](../f/fli-flc.md). The pieces 4, 7, 12, 15 and 18 are used; the palette has values up to 255.

The first picture has the full size of the film. Later ones can be smaller and are drawn at the top left.

## Open questions and notes

- The tool shows 8 frames in a second.
- In this reader a "last pixel" number of piece 7 is followed by another number for the same row, as in the other descriptions of FLC.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: [Bureau 13](https://archive.org/details/msdos_Bureau_13_1995) and [Hell](https://archive.org/details/msdos_Hell_-_A_Cyberpunk_Thriller_1994) at archive.org
- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
