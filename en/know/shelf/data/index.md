# Taking the data with you

The ledger behind this site — all 56 wombats — is available as CSV and JSON files. They contain only the values published on the individual pages: the ones settled on after checking the records. Please use them for your own research, or for checking against other records.

## The files

- [CSV (wombats.csv)](https://womnuts.com/know/shelf/data/wombats.csv)
  56 rows, one per individual; opens in any spreadsheet program. The columns are explained under “What is in them” below.
- [JSON (wombats.json)](https://womnuts.com/know/shelf/data/wombats.json)
  Easy to read from a program. The file itself carries the field guide, the source categories and the citation.

The files are rebuilt whenever the site is updated. The JSON carries a version marker.

## What is in them

- number
  : Ledger number (the same as on the individual pages)
- name_ja / name_en
  : Name (Japanese / English). “(name unknown)” where no name survives
- aus_name
  : The official Australian spelling of the name (given for the individuals it is known for)
- sex_ja / sex_en
  : Sex
- species_ja / species_en
  : Species (only where recorded)
- zoo_ja / zoo_en
  : Main zoo (the zoo at the centre of the record)
- origin_ja / origin_en
  : Place of origin (where it was sent from)
- birth
  : Date of birth (only where an official record gives one)
- arrival
  : Date of arrival. Empty for individuals born in Japan (see date of birth)
- death
  : Date of death. Empty where the end is not known
- birth_source / arrival_source / death_source
  : Source category of the date (table below). Empty where the public pages give no category
- alive
  : Whether the individual is still living
- moves_ja / moves_en
  : Moves (only where recorded; includes moves between zoos in Japan and moves abroad such as breeding loans)
- notes_ja / notes_en
  : Notes (died before a date, whereabouts unknown, and similar)
- url_ja / url_en
  : URL of the individual page

## Dates and source categories

Each date carries the same source category used on the public pages:

| official | official record |
| --- | --- |
| official-ym | official record, to the month |
| news | newspaper reporting |
| panel | Chausuyama Zoo research panel |
| est-taronga | estimate in Taronga Zoo's records |
| mixed-panel-day | official to the month; the day is from Chausuyama Zoo's research panel |
| zoo-pub-37 | as stated on Chausuyama Zoo's official sticker; Taronga Zoo's records give an estimated August 1991 |
| zoo-pub-41 | as stated on Chausuyama Zoo's official sticker; Taronga Zoo's records give an estimated October 1992 |

A date with no category is one the public pages also show without a category. The sources themselves — which zoo's records, which newspaper — are not in the files; they are on each individual's page, under Sources. Dates known only to the month are given as YYYY-MM. Where a wombat is known to have died before a date, the note says so. Where the end is not known, the date of death is left empty.

## What is not in them

Some things are deliberately left out: the working notes behind the checking, correspondence with zoos, personal names, and photographs. The files hold only the values that passed checking and are published on the individual pages.

## Use and citation

Use the files freely — for research, writing, or anything else, commercial or not. If you do, please credit the Agency.

Citation: “The Wombat Detective Agency ― From the Pouch to the World”, a record of every wombat that has lived in Japan (https://womnuts.com/en/)

The Agency is one person's non-profit record-keeping. If you find a mistake, please let us know via Contact on the [front page](https://womnuts.com/en/index.md) .
