---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 8
verses: 36
---
# Leviticus 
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

"Take [[people/Aaron|Aaron]] and his sons with him, and the garments, and the anointing oil, and the bull of the sin offering, and the two rams, and the basket of unleavened bread; ^2

and assemble all the congregation at the door of the Tent of Meeting." ^3

[[people/Moses|Moses]] did as Yahweh commanded him; and the congregation was assembled at the door of the Tent of Meeting. ^4

[[people/Moses|Moses]] said to the congregation, "This is the thing which Yahweh has commanded to be done." ^5

[[people/Moses|Moses]] brought [[people/Aaron|Aaron]] and his sons, and washed them with water. ^6

He put the coat on him, tied the sash on him, clothed him with the robe, put the ephod on him, and he tied the skillfully woven band of the ephod on him, and fastened it to him with it. ^7

He placed the breastplate on him; and in the breastplate he put the Urim and the Thummim. ^8

He set the turban on his head; and on the turban, in front, he set the golden plate, the holy crown; as Yahweh commanded [[people/Moses|Moses]]. ^9

[[people/Moses|Moses]] took the anointing oil, and anointed the tabernacle and all that was in it, and sanctified them. ^10

He sprinkled it on the altar seven times, and anointed the altar and all its vessels, and the basin and its base, to sanctify them. ^11

He poured some of the anointing oil on [[people/Aaron|Aaron]]'s head, and anointed him, to sanctify him. ^12

[[people/Moses|Moses]] brought [[people/Aaron|Aaron]]'s sons, and clothed them with coats, and tied sashes on them, and put headbands on them; as Yahweh commanded Moses. ^13

He brought the bull of the sin offering, and [[people/Aaron|Aaron]] and his sons laid their hands on the head of the bull of the sin offering. ^14

He killed it; and [[people/Moses|Moses]] took the blood, and put it on the horns of the altar round about with his finger, and purified the altar, and poured out the blood at the base of the altar, and sanctified it, to make atonement for it. ^15

He took all the fat that was on the innards, and the cover of the liver, and the two kidneys, and their fat; and [[people/Moses|Moses]] burned it on the altar. ^16

But the bull, and its skin, and its flesh, and its dung, he burned with fire outside the camp; as Yahweh commanded [[people/Moses|Moses]]. ^17

He presented the ram of the burnt offering:  and [[people/Aaron|Aaron]] and his sons laid their hands on the head of the ram. ^18

He killed it; and [[people/Moses|Moses]] sprinkled the blood on the altar round about. ^19

He cut the ram into its pieces; and [[people/Moses|Moses]] burned the head, and the pieces, and the fat. ^20

He washed the innards and the legs with water; and [[people/Moses|Moses]] burned the whole ram on the altar.  It was a burnt offering for a sweet savor.  It was an offering made by fire to Yahweh; as Yahweh commanded Moses. ^21

He presented the other ram, the ram of consecration: and [[people/Aaron|Aaron]] and his sons laid their hands on the head of the ram. ^22

He killed it; and [[people/Moses|Moses]] took some of its blood, and put it on the tip of [[people/Aaron|Aaron]]'s right ear, and on the thumb of his right hand, and on the great toe of his right foot. ^23

He brought [[people/Aaron|Aaron]]'s sons; and [[people/Moses|Moses]] put some of the blood on the tip of their right ear, and on the thumb of their right hand, and on the great toe of their right foot; and Moses sprinkled the blood on the altar round about. ^24

He took the fat, and the fat tail, and all the fat that was on the innards, and the cover of the liver, and the two kidneys, and their fat, and the right thigh; ^25

and out of the basket of unleavened bread, that was before Yahweh, he took one unleavened cake, and one cake of oiled bread, and one wafer, and placed them on the fat, and on the right thigh. ^26

He put all these in [[people/Aaron|Aaron]]'s hands and in his sons' hands, and waved them for a wave offering before Yahweh. ^27

[[people/Moses|Moses]] took them from their hands, and burned them on the altar on the burnt offering.  They were a consecration for a sweet savor. It was an offering made by fire to Yahweh. ^28

[[people/Moses|Moses]] took the breast, and waved it for a wave offering before Yahweh.  It was Moses' portion of the ram of consecration, as Yahweh commanded Moses. ^29

[[people/Moses|Moses]] took some of the anointing oil, and some of the blood which was on the altar, and sprinkled it on [[people/Aaron|Aaron]], on his garments, and on his sons, and on his sons' garments with him, and sanctified Aaron, his garments, and his sons, and his sons' garments with him. ^30

[[people/Moses|Moses]] said to [[people/Aaron|Aaron]] and to his sons, "Boil the flesh at the door of the Tent of Meeting, and there eat it and the bread that is in the basket of consecration, as I commanded, saying, 'Aaron and his sons shall eat it.' ^31

What remains of the flesh and of the bread you shall burn with fire. ^32

You shall not go out from the door of the Tent of Meeting seven days, until the days of your consecration are fulfilled: for he shall consecrate you seven days. ^33

What has been done this day, so Yahweh has commanded to do, to make atonement for you. ^34

At the door of the Tent of Meeting you shall stay day and night seven days, and keep the charge of Yahweh, that you don't die: for so I am commanded." ^35

[[people/Aaron|Aaron]] and his sons did all the things which Yahweh commanded by [[people/Moses|Moses]]. ^36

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