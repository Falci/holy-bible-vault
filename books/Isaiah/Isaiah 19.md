---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 19
verses: 25
---
# Isaiah 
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
## Chapter 19
The burden of Egypt:  "Behold, Yahweh rides on a swift cloud, and comes to Egypt.  The idols of Egypt will tremble at his presence; and the heart of Egypt will melt in its midst. ^1

I will stir up the Egyptians against the Egyptians, and they will fight everyone against his brother, and everyone against his neighbor; city against city, and kingdom against kingdom. ^2

The spirit of Egypt will fail in its midst.  I will destroy its counsel.  They will seek the idols, the charmers, those who have familiar spirits, and the wizards. ^3

I will give over the Egyptians into the hand of a cruel lord. A fierce king will rule over them," says the Lord, Yahweh of Armies. ^4

The waters will fail from the sea, and the river will be wasted and become dry. ^5

The rivers will become foul.  The streams of Egypt will be diminished and dried up.  The reeds and flags will wither away. ^6

The meadows by the Nile, by the brink of the Nile, and all the sown fields of the Nile, will become dry, be driven away, and be no more. ^7

The fishermen will lament, and all those who fish in the Nile will mourn, and those who spread nets on the waters will languish. ^8

Moreover those who work in combed flax, and those who weave white cloth, will be confounded. ^9

The pillars will be broken in pieces.  All those who work for hire will be grieved in soul. ^10

The princes of Zoan are utterly foolish.  The counsel of the wisest counselors of [[people/Pharaoh_7|Pharaoh]] has become stupid. How do you say to Pharaoh, "I am the son of the wise, the son of ancient kings?" ^11

Where then are your wise men?  Let them tell you now; and let them know what Yahweh of Armies has purposed concerning Egypt. ^12

The princes of Zoan have become fools.  The princes of Memphis are deceived.  They have caused Egypt to go astray, who are the cornerstone of her tribes. ^13

Yahweh has mixed a spirit of perverseness in the midst of her; and they have caused Egypt to go astray in all of its works, like a drunken man staggers in his vomit. ^14

Neither shall there be for Egypt any work, which head or tail, palm branch or rush, may do. ^15

In that day the Egyptians will be like women.  They will tremble and fear because of the shaking of the hand of Yahweh of Armies, which he shakes over them. ^16

The land of Judah will become a terror to Egypt.  Everyone to whom mention is made of it will be afraid, because of the plans of Yahweh of Armies, which he determines against it. ^17

In that day, there will be five cities in the land of Egypt that speak the language of Canaan, and swear to Yahweh of Armies. One will be called "The city of destruction." ^18

In that day, there will be an altar to Yahweh in the midst of the land of Egypt, and a pillar to Yahweh at its border. ^19

It will be for a sign and for a witness to Yahweh of Armies in the land of Egypt; for they will cry to Yahweh because of oppressors, and he will send them a savior and a defender, and he will deliver them. ^20

Yahweh will be known to Egypt, and the Egyptians will know Yahweh in that day.  Yes, they will worship with sacrifice and offering, and will vow a vow to Yahweh, and will perform it. ^21

Yahweh will strike Egypt, striking and healing. They will return to Yahweh, and he will be entreated by them, and will heal them. ^22

In that day there will be a highway out of Egypt to Assyria, and the Assyrian shall come into Egypt, and the Egyptian into Assyria; and the Egyptians will worship with the Assyrians. ^23

In that day, Israel will be the third with Egypt and with Assyria, a blessing in the midst of the earth; ^24

because Yahweh of Armies has blessed them, saying, "Blessed be Egypt my people, Assyria the work of my hands, and Israel my inheritance." ^25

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