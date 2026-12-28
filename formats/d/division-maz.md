---
id: division-maz
name: "Division MAZ scene"
also_known_as: ["dVISE scene", "dVISE spline"]
kinds: ["3D model or scene", "animation"]
extensions: ["maz"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Division"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the user guide"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "original software"]
---

# Division MAZ scene

The scene files of dVISE, a virtual reality program by the British company Division. A scene lists objects with their place, look and sound, and says what happens when a visitor touches or picks them up. The program also had small text files with paths for moving objects.

## How to recognise it

Plain text with sections such as `SCENE name {` and `OBJECT name {`. There is no mark at the start.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found.

## Documentation

- [Division: dVISE User Guide, MAZ and SPLINE file formats, December 1993](http://www.martinreddy.net/gfx/3d/MAZ.spec)

No second description was found.

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The [page of free downloads](http://web.archive.org/web/20020621231554/http://www.division.com:80/community/free_downloads.htm) of division.com, saved in June 2002, offers no program of Division itself.

## Related formats

- [Division VIZ and BIZ geometry](../d/division-viz-biz.md): the objects in a scene

## Technical specification

`#` starts a remark.

| Section | Contents |
|---|---|
| `SCENE` | objects, portals, events, frame rate |
| `OBJECT` | `POSITION`, `ORIENTATION` and `SCALE` with three numbers each, `ICON`, and the sections below |
| `VISUAL` | file with the geometry; texture, colour and highlight for front and back; visible or not |
| `COLLISION` | file with the volumes; on or off |
| `LIGHT` | on or off, kind (`directional`, `ambient` or `point`), colour |
| `EVENT` | a name, functions with `;` between them, and `BREAK ;` |
| `CONSTRAINTS` | limits for moving along or turning around each axis |
| `AUDIO` | sound, on or off, volume |

Events are, among others, `SCENE_ENABLE`, `SCENE_ANIMATE` (in every pass), `COLLIDE`, `PICK`, `DROP`, `TOUCH` and `UNTOUCH`. The last four can name the left or right hand. Functions change the light, the background, the visitor's position, sound and visibility, turn an object, or send it along a path.

**Path file.** The first line has the number of points. Each line after it has x, y and z of a point and three angles in radians, with one space between them. The function `followSpline` uses it.

## Open questions and notes

The guide doesn't give an ending for path files. It lists portals and the frame rate without explaining them.

## Sources

- [Division: dVISE User Guide, MAZ and SPLINE file formats, December 1993](http://www.martinreddy.net/gfx/3d/MAZ.spec)
- [Free downloads at division.com, June 2002](http://web.archive.org/web/20020621231554/http://www.division.com:80/community/free_downloads.htm)
