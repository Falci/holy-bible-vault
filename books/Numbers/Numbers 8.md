---
type: chapter
book: Numbers 
book_id: 4 
chapter: 8
verses: 26
---
# Numbers 
---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```
---
## Chapter 8
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

"Speak to [[people/Aaron|Aaron]], and tell him, 'When you light the lamps, the seven lamps shall give light in front of the lampstand.'" ^2

[[people/Aaron|Aaron]] did so.  He lit its lamps to light the area in front of the lampstand, as Yahweh commanded [[people/Moses|Moses]]. ^3

This was the workmanship of the lampstand, beaten work of gold. From its base to its flowers, it was beaten work: according to the pattern which Yahweh had shown [[people/Moses|Moses]], so he made the lampstand. ^4

Yahweh spoke to [[people/Moses|Moses]], saying, ^5

"Take the Levites from among the children of [[people/Jacob|Israel]], and cleanse them. ^6

Thus shall you do to them, to cleanse them:  sprinkle the water of cleansing on them, let them shave their whole bodies with a razor, and let them wash their clothes, and cleanse themselves. ^7

Then let them take a young bull, and its meal offering, fine flour mixed with oil; and another young bull you shall take for a sin offering. ^8

You shall present the Levites before the Tent of Meeting. You shall assemble the whole congregation of the children of [[people/Jacob|Israel]]. ^9

You shall present the Levites before Yahweh.  The children of [[people/Jacob|Israel]] shall lay their hands on the Levites, ^10

and [[people/Aaron|Aaron]] shall offer the Levites before Yahweh for a wave offering, on the behalf of the children of [[people/Jacob|Israel]], that it may be theirs to do the service of Yahweh. ^11

The Levites shall lay their hands on the heads of the bulls, and you shall offer the one for a sin offering, and the other for a burnt offering to Yahweh, to make atonement for the Levites. ^12

You shall set the Levites before [[people/Aaron|Aaron]], and before his sons, and offer them as a wave offering to Yahweh. ^13

Thus you shall separate the Levites from among the children of [[people/Jacob|Israel]], and the Levites shall be mine. ^14

"After that, the Levites shall go in to do the service of the Tent of Meeting:  and you shall cleanse them, and offer them as a wave offering. ^15

For they are wholly given to me from among the children of [[people/Jacob|Israel]]; instead of all who open the womb, even the firstborn of all the children of Israel, I have taken them to me. ^16

For all the firstborn among the children of [[people/Jacob|Israel]] are mine, both man and animal.  On the day that I struck all the firstborn in the land of Egypt, I sanctified them for myself. ^17

I have taken the Levites instead of all the firstborn among the children of [[people/Jacob|Israel]]. ^18

I have given the Levites as a gift to [[people/Aaron|Aaron]] and to his sons from among the children of [[people/Jacob|Israel]], to do the service of the children of Israel in the Tent of Meeting, and to make atonement for the children of Israel; that there be no plague among the children of Israel, when the children of Israel come near to the sanctuary." ^19

Thus did [[people/Moses|Moses]], and [[people/Aaron|Aaron]], and all the congregation of the children of [[people/Jacob|Israel]], to the Levites.  According to all that Yahweh commanded Moses concerning the Levites, so the children of Israel did to them. ^20

The Levites purified themselves from sin, and they washed their clothes; and [[people/Aaron|Aaron]] offered them for a wave offering before Yahweh; and Aaron made atonement for them to cleanse them. ^21

After that, the Levites went in to do their service in the Tent of Meeting before [[people/Aaron|Aaron]], and before his sons: as Yahweh had commanded [[people/Moses|Moses]] concerning the Levites, so they did to them. ^22

Yahweh spoke to [[people/Moses|Moses]], saying, ^23

"This is that which belongs to the Levites:  from twenty-five years old and upward they shall go in to wait on the service in the work of the Tent of Meeting; ^24

and from the age of fifty years they shall cease waiting on the work, and shall serve no more, ^25

but shall minister with their brothers in the Tent of Meeting, to keep the charge, and shall do no service. Thus shall you do to the Levites concerning their duties." ^26

---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```