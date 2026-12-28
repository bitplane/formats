---
id: unreal-text-t3d
name: "Unreal Text File (T3D)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["t3d"]
mime_types: []
platforms: ["Windows"]
developers: ["Epic Games"]
first_released: "<=2004"
date_basis: "sourced limit: version 2.70 of 3D Object Converter, May 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software", "date"]
---

# Unreal Text File (T3D)

A text with the objects of a map for games on the Unreal Engine: brushes, lights, starting points and all other actors. The editor UnrealEd exports and imports it. Copying objects in the editor and pasting them into a text editor gives the same text.

## How to recognise it

A text. A map starts with `Begin Map`, then come blocks from `Begin Actor` to `End Actor`.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.t3d` | loads and saves | shapes | 2.70, May 2004 |

Maps of Unreal Tournament 3 have one more level, `Begin Level`, and a block `Begin Surface`. The editor of that game cannot load the older form.

## What opens it

| Program | What it does |
|---|---|
| UnrealEd (Windows, closed) | exports and imports it: a whole map, chosen actors or one brush |
| 3D Object Converter (Windows, closed) | reads and writes it, by its list |

## Documentation

Fans have described it, and Epic Games has a page on the part of the editor that writes it:

- [Legacy:T3D File](https://unrealarchive.org/wikis/unreal-wiki/Legacy:T3D_File.html), Unreal Wiki, kept by Unreal Archive
- [UPolysExporterT3D](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Editor/UnrealEd/UPolysExporterT3D), Epic Games
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- The wiki page shows part of an exported map.

## Original software

- [Rainbow Six 3 UnrealEd 3 Tutorials](https://archive.org/details/rvsmaps.com-tutorials-mirror): lessons for the editor, not the editor itself

The item was not opened. The editor comes with the games.

## Related formats

- [ActorX skeletal mesh and animation (PSK, PSA)](../a/actorx-psk-psa.md), [Unreal Engine static mesh](../u/unreal-static-mesh.md): models of the same engine
- [TDDD (Turbo Silver and Imagine objects)](../t/turbo-silver-tddd.md), [QuickDraw 3D Metafile (3DMF)](../q/quickdraw-3d-3dmf.md): other formats with this ending

## Technical specification

The text has blocks that can stand in each other. Between them are lines with a property and its value.

```
Begin Map
  Begin Actor Class=... Name=...
    Begin Brush Name=...
      Begin PolyList
        Begin Polygon Item=... Texture=... Flags=... Link=...
          Origin, Normal, TextureU, TextureV: three numbers each
          Vertex: three numbers, one line for each corner
        End Polygon
      End PolyList
    End Brush
  End Actor
End Map
```

Textures are only named, their pixels are not in the file. The finished geometry of the map is not there either: after an import the editor has to build it again.

## Open questions and notes

The list names UnrealEd 3, but the wiki shows that the older editors have the format too.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Legacy:T3D File](https://unrealarchive.org/wikis/unreal-wiki/Legacy:T3D_File.html)
- [UPolysExporterT3D](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Editor/UnrealEd/UPolysExporterT3D)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
