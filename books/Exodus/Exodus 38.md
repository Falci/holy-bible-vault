---
type: chapter
book: Exodus 
book_id: 2 
chapter: 38
verses: 31
---
# Exodus 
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
## Chapter 38
He made the altar of burnt offering of acacia wood.  It was square. Its length was five cubits, its breadth was five cubits, and its height was three cubits. ^1

He made its horns on its four corners.  Its horns were of one piece with it, and he overlaid it with brass. ^2

He made all the vessels of the altar, the pots, the shovels, the basins, the forks, and the fire pans.  He made all its vessels of brass. ^3

He made for the altar a grating of a network of brass, under the ledge around it beneath, reaching halfway up. ^4

He cast four rings for the four ends of brass grating, to be places for the poles. ^5

He made the poles of acacia wood, and overlaid them with brass. ^6

He put the poles into the rings on the sides of the altar, with which to carry it.  He made it hollow with planks. ^7

He made the basin of brass, and its base of brass, out of the mirrors of the ministering women who ministered at the door of the tent of meeting. ^8

He made the court:  for the south side southward the hangings of the court were of fine twined linen, one hundred cubits; ^9

their pillars were twenty, and their sockets twenty, of brass; the hooks of the pillars and their fillets were of silver. ^10

For the north side one hundred cubits, their pillars twenty, and their sockets twenty, of brass; the hooks of the pillars, and their fillets, of silver. ^11

For the west side were hangings of fifty cubits, their pillars ten, and their sockets ten; the hooks of the pillars, and their fillets, of silver. ^12

For the east side eastward fifty cubits. ^13

The hangings for the one side were fifteen cubits; their pillars three, and their sockets three; ^14

and so for the other side:  on this hand and that hand by the gate of the court were hangings of fifteen cubits; their pillars three, and their sockets three. ^15

All the hangings around the court were of fine twined linen. ^16

The sockets for the pillars were of brass.  The hooks of the pillars and their fillets were of silver; and the overlaying of their capitals, of silver; and all the pillars of the court were filleted with silver. ^17

The screen for the gate of the court was the work of the embroiderer, of blue, purple, scarlet, and fine twined linen. Twenty cubits was the length, and the height in the breadth was five cubits, like to the hangings of the court. ^18

Their pillars were four, and their sockets four, of brass; their hooks of silver, and the overlaying of their capitals, and their fillets, of silver. ^19

All the pins of the tent, and around the court, were of brass. ^20

This is the amount of material used for the tent, even the Tent of the Testimony, as they were counted, according to the commandment of [[people/Moses|Moses]], for the service of the Levites, by the hand of [[people/Ithamar|Ithamar]], the son of [[people/Aaron|Aaron]] the priest. ^21

[[people/Bezalel|Bezalel]] the son of [[people/Uri|Uri]], the son of [[people/Hur|Hur]], of the tribe of [[people/Judah|Judah]], made all that Yahweh commanded [[people/Moses|Moses]]. ^22

With him was [[people/Oholiab|Oholiab]], the son of [[people/Ahisamach|Ahisamach]], of the tribe of [[people/Dan|Dan]], an engraver, and a skillful workman, and an embroiderer in blue, in purple, in scarlet, and in fine linen. ^23

All the gold that was used for the work in all the work of the sanctuary, even the gold of the offering, was twenty-nine talents, and seven hundred thirty shekels, after the shekel of the sanctuary. ^24

The silver of those who were numbered of the congregation was one hundred talents, and one thousand seven hundred seventy-five shekels, after the shekel of the sanctuary: ^25

a beka a head, that is, half a shekel, after the shekel of the sanctuary, for everyone who passed over to those who were numbered, from twenty years old and upward, for six hundred three thousand five hundred fifty men. ^26

The one hundred talents of silver were for casting the sockets of the sanctuary, and the sockets of the veil; one hundred sockets for the one hundred talents, a talent for a socket. ^27

Of the one thousand seven hundred seventy-five shekels he made hooks for the pillars, overlaid their capitals, and made fillets for them. ^28

The brass of the offering was seventy talents, and two thousand four hundred shekels. ^29

With this he made the sockets to the door of the tent of meeting, the bronze altar, the bronze grating for it, all the vessels of the altar, ^30

the sockets around the court, the sockets of the gate of the court, all the pins of the tent, and all the pins around the court. ^31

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