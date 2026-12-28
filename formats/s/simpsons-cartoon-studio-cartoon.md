---
id: simpsons-cartoon-studio-cartoon
name: "The Simpsons: Cartoon Studio cartoon"
also_known_as: []
kinds: ["animation"]
extensions: ["ctd"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Fox Interactive"]
first_released: "<=1996"
date_basis: "sourced limit: the year given with the program's disc at the Internet Archive"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "MIME type"]
---

# The Simpsons: Cartoon Studio cartoon

Cartoons made with The Simpsons: Cartoon Studio, a program from 1996. The user places characters, props and backgrounds on a stage, frame by frame. The file holds only the list of what stands where, not the pictures. So the program is needed to play it. The program can also export a cartoon that runs without it.

## How to recognise it

By the ending `.ctd`. Two sample files begin with the text `[2,1,0]`, followed by the byte `A5`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| The Simpsons: Cartoon Studio | the original program; opens, saves and exports cartoons |

## Documentation

- [Manual](https://archive.org/details/simpsonscartoonstudiomanual): saving, opening and exporting

## Samples

- [Preset cartoons](https://archive.org/details/simpsons-cartoon-studio-presets) that came with the program

## Original software

- [Disc of the program](https://archive.org/details/simpsonscartoonstudio96) (1996)
- [The program in one file](https://archive.org/details/the-simpsons-cartoon-studio-1996) (Windows)

## Related formats

None known.

## Technical specification

Seen in two of the preset cartoons. The file is text with lists in square brackets and commas:

1. `[2,1,0]`, then the byte `A5`.
2. A list with the title, the credits and a number.
3. The background with its name, such as `"HEAVEN"`, then `A5` again.
4. A list of numbers for each frame, such as `[5031, 313, 267]`.

What the numbers mean isn't known. The way the text is written points to Macromedia Director.

## Open questions and notes

- Lists of file endings give `.tmr` for this program. No file with that ending was found.

## Sources

- [Manual](https://archive.org/details/simpsonscartoonstudiomanual)
