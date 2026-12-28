---
id: xnormal-sbm
name: "xNormal Simple Binary Mesh (SBM)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["sbm"]
mime_types: []
platforms: ["Windows"]
developers: ["S. Orgaz"]
first_released: "<=2014"
date_basis: "sourced limit: version 6.0 of 3D Object Converter, November 2014"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["documentation", "date"]
---

# xNormal Simple Binary Mesh (SBM)

The mesh format of xNormal, a free Windows program that computes normal maps and other textures from a detailed model for a simple one. By the help it can also hold a "cage", a second hull around the model.

## How to recognise it

The file starts with `SBM` and the byte 0x1A.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.sbm` | loads and saves | shapes, texture coordinates | 6.0, November 2014 |

## What opens it

| Program | What it does |
|---|---|
| xNormal (Windows, closed, free) | the program itself |
| 3D Object Converter (Windows, closed) | reads and writes it, by its list |

## Documentation

The help names the format, but does not describe the bytes. The kit for programmers (SDK) below was not opened:

- [xNormal 3 Help](https://github.com/loonaticx/xNormal_App/blob/fcc38fe6821c7bc5497e9f8ec9764ce3541dbaaf/docs/xNormalHelp.pdf)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- Examples that come with xNormal 3.19.3: [acid_low.sbm](https://github.com/loonaticx/xNormal_App/blob/fcc38fe6821c7bc5497e9f8ec9764ce3541dbaaf/examples/acid/acid_low.sbm), [box.SBM](https://github.com/loonaticx/xNormal_App/blob/fcc38fe6821c7bc5497e9f8ec9764ce3541dbaaf/examples/cornell%20box/box.SBM), and more in the same folders

## Original software

- [xNormal 3.17.16 SDK](https://archive.org/details/xNormal_3.17.16_SDK)
- [xNormal 3.19.3](https://github.com/loonaticx/xNormal_App/tree/fcc38fe6821c7bc5497e9f8ec9764ce3541dbaaf), a copy kept by a user because the site of the program is gone

They were not opened for this page.

## Related formats

None known.

## Technical specification

In both examples the name of the first mesh stands at offset 18, with its length in the 4 bytes before it. The points follow as floating-point numbers. The rest was not looked into.

## Open questions and notes

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [xNormal 3 Help](https://github.com/loonaticx/xNormal_App/blob/fcc38fe6821c7bc5497e9f8ec9764ce3541dbaaf/docs/xNormalHelp.pdf)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
