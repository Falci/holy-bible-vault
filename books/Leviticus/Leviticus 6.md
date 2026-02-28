---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 6
verses: 30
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
## Chapter 6
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

"If anyone sins, and commits a trespass against Yahweh, and deals falsely with his neighbor in a matter of deposit, or of bargain, or of robbery, or has oppressed his neighbor, ^2

or has found that which was lost, and dealt falsely therein, and swearing to a lie; in any of all these things that a man does, sinning therein; ^3

then it shall be, if he has sinned, and is guilty, he shall restore that which he took by robbery, or the thing which he has gotten by oppression, or the deposit which was committed to him, or the lost thing which he found, ^4

or any thing about which he has sworn falsely; he shall restore it even in full, and shall add a fifth part more to it. To him to whom it belongs he shall give it, in the day of his being found guilty. ^5

He shall bring his trespass offering to Yahweh, a ram without blemish from the flock, according to your estimation, for a trespass offering, to the priest. ^6

The priest shall make atonement for him before Yahweh, and he will be forgiven concerning whatever he does to become guilty." ^7

Yahweh spoke to [[people/Moses|Moses]], saying, ^8

"Command [[people/Aaron|Aaron]] and his sons, saying, 'This is the law of the burnt offering:  the burnt offering shall be on the hearth on the altar all night until the morning; and the fire of the altar shall be kept burning on it. ^9

The priest shall put on his linen garment, and he shall put on his linen breeches upon his body; and he shall remove the ashes from where the fire has consumed the burnt offering on the altar, and he shall put them beside the altar. ^10

He shall take off his garments, and put on other garments, and carry the ashes outside the camp to a clean place. ^11

The fire on the altar shall be kept burning on it, it shall not go out; and the priest shall burn wood on it every morning: and he shall lay the burnt offering in order upon it, and shall burn on it the fat of the peace offerings. ^12

Fire shall be kept burning on the altar continually; it shall not go out. ^13

"'This is the law of the meal offering:  the sons of [[people/Aaron|Aaron]] shall offer it before Yahweh, before the altar. ^14

He shall take from there his handful of the fine flour of the meal offering, and of its oil, and all the frankincense which is on the meal offering, and shall burn it on the altar for a sweet savor, as its memorial, to Yahweh. ^15

That which is left of it [[people/Aaron|Aaron]] and his sons shall eat. It shall be eaten without yeast in a holy place. They shall eat it in the court of the Tent of Meeting ^16

It shall not be baked with yeast.  I have given it as their portion of my offerings made by fire.  It is most holy, as the sin offering, and as the trespass offering. ^17

Every male among the children of [[people/Aaron|Aaron]] shall eat of it, as their portion forever throughout your generations, from the offerings of Yahweh made by fire.  Whoever touches them shall be holy.'" ^18

Yahweh spoke to [[people/Moses|Moses]], saying, ^19

"This is the offering of [[people/Aaron|Aaron]] and of his sons, which they shall offer to Yahweh in the day when he is anointed: the tenth part of an ephah of fine flour for a meal offering perpetually, half of it in the morning, and half of it in the evening. ^20

It shall be made with oil in a baking pan.  When it is soaked, you shall bring it in.  You shall offer the meal offering in baked pieces for a sweet savor to Yahweh. ^21

The anointed priest that will be in his place from among his sons shall offer it.  By a statute forever, it shall be wholly burnt to Yahweh. ^22

Every meal offering of a priest shall be wholly burned. It shall not be eaten." ^23

Yahweh spoke to [[people/Moses|Moses]], saying, ^24

"Speak to [[people/Aaron|Aaron]] and to his sons, saying, 'This is the law of the sin offering:  in the place where the burnt offering is killed, the sin offering shall be killed before Yahweh. It is most holy. ^25

The priest who offers it for sin shall eat it.  It shall be eaten in a holy place, in the court of the Tent of Meeting. ^26

Whatever shall touch its flesh shall be holy.  When there is any of its blood sprinkled on a garment, you shall wash that on which it was sprinkled in a holy place. ^27

But the earthen vessel in which it is boiled shall be broken; and if it is boiled in a bronze vessel, it shall be scoured, and rinsed in water. ^28

Every male among the priests shall eat of it:  it is most holy. ^29

No sin offering, of which any of the blood is brought into the Tent of Meeting to make atonement in the Holy Place, shall be eaten: it shall be burned with fire. ^30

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