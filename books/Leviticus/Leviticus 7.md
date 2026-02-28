---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 7
verses: 38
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
## Chapter 7
"'This is the law of the trespass offering.  It is most holy. ^1

In the place where they kill the burnt offering, he shall kill the trespass offering; and its blood he shall sprinkle on the altar round about. ^2

He shall offer all of its fat:  the fat tail, and the fat that covers the innards, ^3

and the two kidneys, and the fat that is on them, which is by the loins, and the cover on the liver, with the kidneys, shall he take away; ^4

and the priest shall burn them on the altar for an offering made by fire to Yahweh:  it is a trespass offering. ^5

Every male among the priests may eat of it.  It shall be eaten in a holy place.  It is most holy. ^6

"'As is the sin offering, so is the trespass offering; there is one law for them.  The priest who makes atonement with them shall have it. ^7

The priest who offers any man's burnt offering, even the priest shall have for himself the skin of the burnt offering which he has offered. ^8

Every meal offering that is baked in the oven, and all that is dressed in the frying pan, and on the baking pan, shall be the priest's who offers it. ^9

Every meal offering, mixed with oil or dry, belongs to all the sons of [[people/Aaron|Aaron]], one as well as another. ^10

"'This is the law of the sacrifice of peace offerings, which one shall offer to Yahweh. ^11

If he offers it for a thanksgiving, then he shall offer with the sacrifice of thanksgiving unleavened cakes mixed with oil, and unleavened wafers anointed with oil, and cakes mixed with oil. ^12

With cakes of leavened bread he shall offer his offering with the sacrifice of his peace offerings for thanksgiving. ^13

Of it he shall offer one out of each offering for a heave offering to Yahweh.  It shall be the priest's who sprinkles the blood of the peace offerings. ^14

The flesh of the sacrifice of his peace offerings for thanksgiving shall be eaten on the day of his offering. He shall not leave any of it until the morning. ^15

"'But if the sacrifice of his offering is a vow, or a freewill offering, it shall be eaten on the day that he offers his sacrifice; and on the next day what remains of it shall be eaten: ^16

but what remains of the flesh of the sacrifice on the third day shall be burned with fire. ^17

If any of the flesh of the sacrifice of his peace offerings is eaten on the third day, it will not be accepted, neither shall it be imputed to him who offers it. It will be an abomination, and the soul who eats any of it will bear his iniquity. ^18

"'The flesh that touches any unclean thing shall not be eaten. It shall be burned with fire.  As for the flesh, everyone who is clean may eat it; ^19

but the soul who eats of the flesh of the sacrifice of peace offerings, that belongs to Yahweh, having his uncleanness on him, that soul shall be cut off from his people. ^20

When anyone touches any unclean thing, the uncleanness of man, or an unclean animal, or any unclean abomination, and eats some of the flesh of the sacrifice of peace offerings, which belong to Yahweh, that soul shall be cut off from his people.'" ^21

Yahweh spoke to [[people/Moses|Moses]], saying, ^22

"Speak to the children of [[people/Jacob|Israel]], saying, 'You shall eat no fat, of ox, or sheep, or goat. ^23

The fat of that which dies of itself, and the fat of that which is torn of animals, may be used for any other service, but you shall in no way eat of it. ^24

For whoever eats the fat of the animal, of which men offer an offering made by fire to Yahweh, even the soul who eats it shall be cut off from his people. ^25

You shall not eat any blood, whether it is of bird or of animal, in any of your dwellings. ^26

Whoever it is who eats any blood, that soul shall be cut off from his people.'" ^27

Yahweh spoke to [[people/Moses|Moses]], saying, ^28

"Speak to the children of [[people/Jacob|Israel]], saying, 'He who offers the sacrifice of his peace offerings to Yahweh shall bring his offering to Yahweh out of the sacrifice of his peace offerings. ^29

With his own hands he shall bring the offerings of Yahweh made by fire.  He shall bring the fat with the breast, that the breast may be waved for a wave offering before Yahweh. ^30

The priest shall burn the fat on the altar, but the breast shall be [[people/Aaron|Aaron]]'s and his sons'. ^31

The right thigh you shall give to the priest for a heave offering out of the sacrifices of your peace offerings. ^32

He among the sons of [[people/Aaron|Aaron]] who offers the blood of the peace offerings, and the fat, shall have the right thigh for a portion. ^33

For the waved breast and the heaved thigh I have taken from the children of [[people/Jacob|Israel]] out of the sacrifices of their peace offerings, and have given them to [[people/Aaron|Aaron]] the priest and to his sons as their portion forever from the children of Israel.'" ^34

This is the anointing portion of [[people/Aaron|Aaron]], and the anointing portion of his sons, out of the offerings of Yahweh made by fire, in the day when he presented them to minister to Yahweh in the priest's office; ^35

which Yahweh commanded to be given them of the children of [[people/Jacob|Israel]], in the day that he anointed them.  It is their portion forever throughout their generations. ^36

This is the law of the burnt offering, of the meal offering, and of the sin offering, and of the trespass offering, and of the consecration, and of the sacrifice of peace offerings; ^37

which Yahweh commanded [[people/Moses|Moses]] in Mount Sinai, in the day that he commanded the children of [[people/Jacob|Israel]] to offer their offerings to Yahweh, in the wilderness of Sinai. ^38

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