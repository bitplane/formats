---
id: redqueen-rrt
name: "Redqueen Rendering Tool scene (RRT)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["rrt"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2003"
date_basis: "sourced limit: a Japanese page of 23 March 2003 shows an example"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "documentation", "original software", "date"]
---

# Redqueen Rendering Tool scene (RRT)

A scene for the Redqueen Rendering Tool, a renderer. It is a text that people can write by hand.

## How to recognise it

By the ending and the words: blocks such as `renderer`, `pointlight` and `background`, each closed by `end`.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.rrt` | loads | shapes, materials | 3.10, October 2004 |

## What opens it

| Program | What it does |
|---|---|
| Redqueen Rendering Tool (closed) | the program itself |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

No full description was found. An example:

- [Redqueen Rendering Tool](http://rman.sakura.ne.jp/sfx/vl/redqueen.html), in Japanese: a test of the program with the settings and lights of a scene
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

The version of 2003 was not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026. The [Redqueen of 2015](https://github.com/shinjiogaki/redqueen_legacy/tree/b13256b6988d2b1b073dda0ed52f045ddc1ff032) contains a program, `bin/redqueen.exe`; it is probably a later version and uses scenes with another ending.

## Related formats

- [3D Studio scene (3DS, PRJ, MLI)](../0-9/3d-studio-3ds.md): the author of the example made his `.rrt` out of such a file

## Technical specification

The text has blocks. A block starts with a line that has only its name, then come lines with a word and its values, and the line `end` closes it.

| Block | Words in the example |
|---|---|
| `renderer` | `maxtracedepth`, `oversampling`, `gisample`, `gitint`, `photonsearchradius`, `densityestimation` and others |
| `pointlight` | `color`, `location`, `sample`, `nodecrease` |
| `background` | `type`, `color`, `multiplie`, `hdri` with the name of a picture, `imagetiling` |

The example does not show how shapes are written.

## Open questions and notes

A later [Redqueen](https://github.com/shinjiogaki/redqueen_legacy/tree/b13256b6988d2b1b073dda0ed52f045ddc1ff032) of 2015 has scenes with the ending `.rq`. Its account gives the name of the developer; that it continues the program of 2003 is likely, but not stated there.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Redqueen Rendering Tool](http://rman.sakura.ne.jp/sfx/vl/redqueen.html)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
