---
id: x2d-stanford
name: "X2D"
also_known_as: ["XML 2D graphics"]
kinds: ["vector", "animation"]
extensions: ["x2d"]
mime_types: []
platforms: []
developers: ["Stanford University, Interactive Workspaces project"]
first_released: "<=1999"
date_basis: "sourced limit: the server dates the specification page to 10 November 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "original software"]
---

# X2D

A draft for interactive drawings in XML, made at Stanford for rooms with large and small screens. It mixes shapes, text, pictures, animation and 3D scenes, and can react to pens and gestures. The authors wrote it while SVG was still in the works, and borrowed from it. It isn't X3D, although an X3D scene can be placed in it.

## How to recognise it

XML with the root element `<x2d`, with `width` and `height`.

## Versions and variants

The authors' pages describe one version, which wasn't finished.

## What opens it

No program that reads these files was found. The authors' text mentions a viewer of their own.

## Documentation

- [X2D specifications](https://graphics.stanford.edu/projects/iwork/old/x2d/): contents and aims.
- [Structure](https://graphics.stanford.edu/projects/iwork/old/x2d/document-structure.htm), [shapes](https://graphics.stanford.edu/projects/iwork/old/x2d/shapes.htm), [text](https://graphics.stanford.edu/projects/iwork/old/x2d/text.htm), [pictures](https://graphics.stanford.edu/projects/iwork/old/x2d/images.htm) and [components](https://graphics.stanford.edu/projects/iwork/old/x2d/components.htm): the drawing itself.
- [Animation](https://graphics.stanford.edu/projects/iwork/old/x2d/animation.html), [events](https://graphics.stanford.edu/projects/iwork/old/x2d/interactivity.html) and [actions](https://graphics.stanford.edu/projects/iwork/old/x2d/actions.htm): movement and input.
- [3D scenes](https://graphics.stanford.edu/projects/iwork/old/x2d/3d.html) and [their nodes](https://graphics.stanford.edu/projects/iwork/old/x2d/nodes.html): the part taken from X3D and VRML.
- [Display](https://graphics.stanford.edu/projects/iwork/old/x2d/display.htm) and [other elements](https://graphics.stanford.edu/projects/iwork/old/x2d/misc.html): settings for a screen, titles and timers.

## Samples

None recorded yet.

## Original software

No program was found. The project's [old pages](https://graphics.stanford.edu/projects/iwork/old/) offer none for download.

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md), the main model.
- [X3D](../x/x3d.md), whose scenes can be placed in a drawing.

## Technical specification

The origin is at the top left. A document may have a `head` with settings for the display and the background, and a `body`.

| Element | Meaning |
| --- | --- |
| `rectangle` or `rect`, `circle`, `ellipse` | shapes; a circle has `cx`, `cy` and `r` |
| `line`, `polyline`, `polygon` | lists of points in `verts` |
| `text`, `paragraph` or `p` | text with a place and a font |
| `image` | a picture from `url` |
| `group`, `transform` | several parts together; moved, turned or scaled |
| `x3d` | a window onto a 3D scene, from `url` or written inside |
| `declare` | parts that are only stored. `use ref="…"` draws one, and can change its attributes |
| `animation` | `keyframe` elements, with straight or cubic steps in between |
| `controller`, `trigger` | what mouse, pointer or gesture sets off |
| `reconfigure`, `insert`, `remove` | actions that change parts |
| `play`, `stop`, `pause`, `goto`, `rewind`, `forward` | actions for an animation |
| `link` | action that opens an address |
| `title`, `description`, `timer` | tooltip, plain text for a part, and an action at a given time |

A place is given as `position="x y"` or as `x` and `y`, a size as `size` or as `width` and `height`. Shapes have `fill` and `outline`. Colours are names or red, green, blue and opacity from 0 to 1.

## Open questions and notes

- The examples on the pages don't always agree with the text: some use `dim`, `w` and `h` for the size.
- One search of public code found the name only in the lists of TrID, which looks for the root element.

## Sources

- [X2D specifications](https://graphics.stanford.edu/projects/iwork/old/x2d/)
- [Structure](https://graphics.stanford.edu/projects/iwork/old/x2d/document-structure.htm)
- [shapes](https://graphics.stanford.edu/projects/iwork/old/x2d/shapes.htm)
- [text](https://graphics.stanford.edu/projects/iwork/old/x2d/text.htm)
- [pictures](https://graphics.stanford.edu/projects/iwork/old/x2d/images.htm)
- [components](https://graphics.stanford.edu/projects/iwork/old/x2d/components.htm)
- [Animation](https://graphics.stanford.edu/projects/iwork/old/x2d/animation.html)
- [events](https://graphics.stanford.edu/projects/iwork/old/x2d/interactivity.html)
- [actions](https://graphics.stanford.edu/projects/iwork/old/x2d/actions.htm)
- [3D scenes](https://graphics.stanford.edu/projects/iwork/old/x2d/3d.html)
- [their nodes](https://graphics.stanford.edu/projects/iwork/old/x2d/nodes.html)
- [Display](https://graphics.stanford.edu/projects/iwork/old/x2d/display.htm)
- [other elements](https://graphics.stanford.edu/projects/iwork/old/x2d/misc.html)
- [Interactive Workspaces, old pages](https://graphics.stanford.edu/projects/iwork/old/)
