---
id: microforum-mbmp
name: "Microforum MBMP"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["mbm", "csf"]
mime_types: []
platforms: ["Windows"]
developers: ["Microforum International"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions", "documentation", "specification", "reverse engineering", "date"]
---

# Microforum MBMP

Several pictures in one file, from games by Microforum such as Dagger's Rage and Expect No Mercy.

## How to recognise it

A [RIFF](https://fileformats.archiveteam.org/wiki/RIFF) file: it begins with `RIFF`, and `MBMPsize` is at offset 8 (TrID, from 104 files).

## Versions and variants

No versions were found.

## What opens it

Only the games themselves are known to read it.

## Documentation

None found.

## Samples

- Inside the disc image of [Dagger's Rage](https://archive.org/details/daggers-rage): the list of its files has 62 `.MBM` files, such as `DAGGER/ABURNER.MBM` with 48,538 bytes, from 1995 (not opened)
- Inside that of [Expect No Mercy](https://archive.org/details/expect-no-mercy): 15 `.CSF` files in the folder `DUDES`, such as `BLACK.CSF` with 1,448,130 bytes (not opened)

## Original software

- [Dagger's Rage](https://archive.org/details/daggers-rage), Microforum International, 1995, for Windows 3.1, disc image, with its [manual](https://archive.org/details/daggers-rage-manual) and a [demo](https://archive.org/details/DAGGER)
- [Expect No Mercy](https://archive.org/details/expect-no-mercy), Microforum, 1995, for Windows 3.x, disc image, with its [manual](https://archive.org/details/expect-no-mercy-manual) and a [demo](https://archive.org/details/NOMERCY_201407)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Not known.

## Open questions and notes

None recorded yet.

## Sources

- Date, the year of Expect No Mercy: <https://en.wikipedia.org/wiki/Expect_No_Mercy_(video_game)>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Microforum MBMP Multi-Bitmap)
- [Dagger's Rage](https://archive.org/details/daggers-rage) and [Expect No Mercy](https://archive.org/details/expect-no-mercy) at the Internet Archive: maker, year, system and lists of files
