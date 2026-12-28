---
id: visiomodeler-model
name: "VisioModeler model (IMO, IML, IMD)"
also_known_as: ["InfoModeler model"]
kinds: ["vector"]
extensions: ["imo", "iml", "imd"]
mime_types: []
platforms: ["Windows"]
developers: ["Asymetrix", "Visio Corporation", "Microsoft"]
first_released: ">=1994"
date_basis: "sourced limit: [an interview in DBMS magazine](https://www.orm.net/pdf/DBMSInt.pdf), which gives February 1994 for the first InfoModeler"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification", "original software"]
---

# VisioModeler model (IMO, IML, IMD)

Diagrams of a database from VisioModeler, a program first sold as InfoModeler. It draws facts and rules as object-role models (ORM) and turns them into tables.

## How to recognise it

By the endings. No first bytes are known. Other files have the ending `.imd` too; the [TrID list](https://mark0.net/soft-trid-deflist-i.html) has disk images that start with `IMDU`.

## Versions and variants

| Ending | Content |
|---|---|
| `.imo` | ORM model |
| `.iml` | logical model |
| `.imd` | dictionary: the tables that the program made from the ORM model |

## What opens it

| Program | What it does |
|---|---|
| Microsoft Visio with database models | imports the `.imd` files of VisioModeler 2.0 or later |
| VisioModeler | the original program |

## Documentation

- [Create a database model in Visio](https://support.microsoft.com/en-us/visio/create-a-database-model-also-known-as-entity-relationship-diagram-in-visio): what Visio imports
- [Guide to VisioModeler](https://www.orm.net/pdf/VMuse.pdf): the endings `.imo` and `.imd`
- [Book chapter on imports to Visio](https://flylib.com/books/en/1.100.1/reverse_engineering_and_importing_to_orm.html): the three endings

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "VisioModeler" and "InfoModeler". The site infomodeler.com leads to visio.com in the web archive of 1998, and no page for VisioModeler was found there.

## Related formats

- [Visio](../v/visio.md): drawings of the program that took over the models
- [Coktel Vision film (IMD)](../c/coktel-imd.md): another file with the ending `.imd`

## Technical specification

Not described. The name `.imd` stands for InfoModeler Dictionary.

## Open questions and notes

None recorded yet.

## Sources

- [Create a database model in Visio](https://support.microsoft.com/en-us/visio/create-a-database-model-also-known-as-entity-relationship-diagram-in-visio)
- [Guide to VisioModeler](https://www.orm.net/pdf/VMuse.pdf)
- [Book chapter on imports to Visio](https://flylib.com/books/en/1.100.1/reverse_engineering_and_importing_to_orm.html)
