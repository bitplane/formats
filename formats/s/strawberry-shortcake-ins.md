---
id: strawberry-shortcake-ins
name: "Strawberry Shortcake: The Sweet Dreams Game model (INS)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["ins"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2007"
date_basis: "sourced limit: the version for Windows came out in 2007, [Wikipedia](https://en.wikipedia.org/wiki/List_of_Strawberry_Shortcake_video_games)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["developer", "samples", "original software", "date"]
---

# Strawberry Shortcake: The Sweet Dreams Game model (INS)

The game Strawberry Shortcake: The Sweet Dreams Game keeps objects of its scenes in `.ins` files. Only the start of the layout is known, from one posting in a forum.

## How to recognise it

- No mark is known. The file starts with the number of points of the first object.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| 3D Object Converter | closed program; reads the files since version 4.421 of August 2010 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Forum topic [Strawberry Shortcake The Sweet Dreams Game models](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Strawberry%20Shortcake%20The%20Sweet%20Dreams%20Game%20models_4389.md), 2010: a list of the fields by the user FurryFan.

## Samples

None recorded yet.

## Original software

The game for Windows wasn't found. There is the [manual of the version for PlayStation 2](https://archive.org/details/ps2_Strawberry_Shortcake-_The_Sweet_Dreams_Game_USA).

## Related formats

None known.

## Technical specification

All numbers have four bytes; floats have single precision. The numbers quoted in the topic are little-endian. An object begins with its points:

%
4 | number of points
12 for each point | place: x, y, z as floats
12 for each point | normal: x, y, z as floats
? | a further list of floats, nearly always 64.0. The posting calls it a possible weight of the points and gives "X, Y, Z" for it, with a question mark
4 | whole number, meaning not known
4 | whole number, meaning not known
? | in some objects a list that seems to tie points to bones
%

One or more parts with triangles follow:

%
4 | whole number, meaning not known
4 | whole number, meaning not known
4 | 0 or 0xFFFFFFFF
4 | size of the rest of the part
12 for each triangle | three point numbers
24 for each triangle | three pairs u, v as floats, one for each corner
%

## Open questions and notes

- The posting doesn't say whether the three lists of the points lie one after the other or are mixed point by point. The order above is the order of the posting.
- It also doesn't say whether the point numbers start at 0, or whether all triangles come before all texture coordinates.
- The author of 3D Object Converter wrote that the posting covers only the first object of a file.
- The game's folder also holds `.col`, `.gel`, `.lit`, `.mat`, `.mb2`, `.psi`, `.rck`, `.str` and `.vis` files. None is described in the topic.
- No other description was found. The posting mentions a wiki of the time, which is gone.

## Sources

- Date: <https://en.wikipedia.org/wiki/List_of_Strawberry_Shortcake_video_games>
- [Strawberry Shortcake The Sweet Dreams Game models](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Strawberry%20Shortcake%20The%20Sweet%20Dreams%20Game%20models_4389.md)
