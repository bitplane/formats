---
id: freecad-koh-assembly
name: "freeCAD (Koh) assembly"
also_known_as: ["AR-CAD freeCAD", "freeCAD 1 assembly"]
kinds: ["3D model or scene", "animation"]
extensions: ["asm"]
mime_types: []
platforms: ["Windows"]
developers: ["Aik-Siong Koh"]
first_released: "2000"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions"]
---

# freeCAD (Koh) assembly

**This isn't today's [FreeCAD](https://www.freecad.org/).** It is an older program of the same name by Aik-Siong Koh, from 2000, and its files have nothing to do with FreeCAD's `.FCStd`.

An assembly has solid parts, joints and motors between them, springs and forces, and, after a simulation, the whole motion: where each part was at each time, how fast it moved, and the forces in the joints.

## How to recognise it

It is a [VisualWorks BOSS stream](../v/visualworks-boss-stream.md), so it begins with `BOSS 7 `. The root object has the class `GEOAssembly`.

`.asm` is mostly used for the source of assembly language, and other CAD programs use it for assemblies too.

## Versions and variants

Only version 1, of September 2000, was looked at. Versions 8.4 and 9 are on the maker's site, and their files weren't seen.

## What opens it

| Program | What it does |
|---|---|
| freeCAD (closed, free of charge) | the original program |

No open reader was found. The program exports only a table of numbers as text, and no drawing.

## Documentation

No description of the file was found. [The solver in today's FreeCAD](https://github.com/FreeCAD/OndselSolver) points to the help of version 9 of this program for its own documentation.

## Samples

Ten assemblies come with the program, among them a crank with a piston, four bars in a ring, pendulums and a gyroscope.

## Original software

- freeCAD 1 for Windows on [DiscMaster](https://discmaster.textfiles.com/browse/10268), as `disc4/cad/freecad1.zip` on CICA 32 for Windows of January 2001
- [Later versions on the maker's site](http://ar-cad.com/freecad/download.html)

## Related formats

- [VisualWorks BOSS stream](../v/visualworks-boss-stream.md), the container

## Technical specification

The layout was worked out from 45 assemblies with known contents and the ten samples. A second reader, written from the description below, takes all 55 to the last byte. With it, the marker pairs of every joint fit together at every saved time, within 0.02 mm, and the volume, mass, spring forces and speeds that were tried agree with the shapes and places.

All lengths are in metres, angles in radians, masses in kg, times in seconds and forces in newtons. The file doesn't say so. Numbers are f64.

### Common parts

The container names the classes and their variables, so only the meaning is given here.

Many objects have an `eventTable`, a dictionary with the name (`getName`) and whatever not every object has. A value in it can be wrapped in a `MessageSend` with the selector `yourself`. The value is then its `receiver`.

`GEOCartesianFrame2` is a place: `refFrame` is the frame it is measured from, `rFfF` its origin there, and `aAFf` its turn as three rows of a matrix. A point p of the thing is at `rFfF` + `aAFf` × p in the outer frame.

### Assembly and parts

| Object | What it holds |
|---|---|
| `GEOAssembly` | `anyParts`, `markers`, and `constraintSets` for joints and motors. In its dictionary: `getForcesTorques`, `getGravity`, and after a simulation `getTimeSeries`, `getSimulationData` and `getAnimationData` |
| `GEOPart` | its frame, `markers`, `featureOrder` (how it was made) and `solidModel` (the finished solid). In its dictionary: `getMassMarker`, `getInputData`, `getDataSeries`. The dictionary of its frame has the starting speeds, `getvOfO` and `getomeOfO` |
| `GEOExtrudedFeature` | a `sketch`, `zStart` and `zEnd`. The sketch lies in a frame of its own |
| `GEONotDoneFeature` | a sketch without a height yet. There is no solid then |
| `GEORectangle` | `xLength`, `yLength`, from the lower left corner |
| `GEOEllipse` | `xRadius`, `yRadius`, from the centre. A circle is one too, with equal radii |

**The solid** is made of flat faces and is always complete, so nothing has to be worked out. `GEOSolidModel` has `vertexs` with a `point`, `edges` with two corners and the faces on both sides, and `faces` with a `polyline`. The points of a polyline are in its own frame, and the first is repeated at the end. A circle or an ellipse has 16 flat sides, so its volume is 2.6% too small, and its mass too. For a round export take the sketch and the two heights.

`GEOMassMarker` has `mass`, three moments, `density`, and the centre of mass as its frame. After somebody has typed a mass, the old density is still there, so compare the mass with density × volume.

### Markers, joints and motors

A `GEOMarker` is a set of axes on a part or on the assembly. A joint has no shape. It names two markers, `markerI` and `markerJ`, and says how they may move against each other:

| Class | What is free |
|---|---|
| `GEORevoluteJoint` | turning about z |
| `GEOCylindricalJoint` | turning about z and sliding along z |
| `GEOTranslationalJoint` | sliding along z |
| `GEOSphericalJoint` | all turning |
| `GEOUniversalJoint` | turning about two axes |
| `GEOPlanarJoint` | sliding in x and y, and turning about z |
| `GEOFixedJoint` | nothing |
| `GEOKineIJ` | everything. It only measures |

Four of these were checked in motion: revolute, cylindrical, translational and spherical. The others are from the program's help.

Joints can form a ring. In four bars in a ring each part hangs between two others, and none of them is the parent.

**The drawn places don't have to fit the joints.** Before the first simulation the parts can lie apart, as they were drawn. The simulation brings them together.

A motor is an object of its own on two markers: `GEORotationalMotion` gives the turn about z in `phiIJ`, and `GEOTranslationalMotion` the place along z in `zIJ`. The value is a function of time, a `StMPolynomial` whose `coeffs` are a constant and a slope.

### Forces

| Class | Meaning |
|---|---|
| `GEOSpringDamperForce` | pull = `setForce` + `stiffness` × (length - `setLength`) + `damping` × speed |
| `GEOSpringDamperTorque` | the same for turning, with `setTorque` and `setAngle` |
| `GEOGeneralForce`, `GEOGeneralTorque` | three functions of time in `aFIeKe` or `aTIeKe`. Only the third, along z, can be typed |
| `GEOGravity` | `gXYZ` |

All but gravity are between two markers. Parts don't push each other away: there is nothing for contact.

### Motion

`getTimeSeries` of the assembly has `start`, `stop` and `step`. `stop` is a tenth of a step too late. In a run without inertia there can be one result less than times, so count the results.

`getDataSeries` of each part has a `GEOPosVelAccData` for each time, for the origin of the part and along the axes of the world:

| Variable | Meaning |
|---|---|
| `rOfO`, `aAOf` | place, and turn as a matrix |
| `vOfO`, `omeOfO` | speed and turning speed |
| `aOfO`, `alpOfO` | the two accelerations |

Joints, motors and forces have a series of `GEOForceTorqueData`, with the force `aFIO` and the torque `aTIO` on the first marker.

- **The steps can be far apart.** In one sample a part turns by 180 degrees from one saved time to the next, so the places alone don't say which way round. The turning speed does
- **The matrices are off by up to 0.0001** from a pure turn, since they come out of a calculation. Straighten them before turning them into quaternions
- **The frames of the parts hold what was on the screen** when the file was saved: the first time, the last, or the picture at which the film was stopped. In all 18 files with a motion it is one of the saved times

`getAnimationData` has the number of the current picture and the pictures for each second.

### What isn't in it

No names of people or computers, no paths, dates, layers, colours or views were found. An object that was deleted is gone from the file.

## Open questions and notes

- Files of later versions
- Which neighbours an edge of a solid names, as some are missing

## Sources

- <https://discmaster.textfiles.com/browse/10268>
- <http://ar-cad.com/freecad/download.html>
- <https://github.com/FreeCAD/OndselSolver>
- Experiments with version 1
