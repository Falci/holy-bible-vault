---
type: chapter
book: Amos 
book_id: 30 
chapter: 3
verses: 15
---
# Amos 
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
## Chapter 3
Hear this word that Yahweh has spoken against you, children of [[people/Jacob|Israel]], against the whole family which I brought up out of the land of Egypt, saying: ^1

"You only have I chosen of all the families of the earth. Therefore I will punish you for all of your sins." ^2

Do two walk together, unless they have agreed? ^3

Will a lion roar in the thicket, when he has no prey? Does a young lion cry out of his den, if he has caught nothing? ^4

Can a bird fall in a trap on the earth, where no snare is set for him?  Does a snare spring up from the ground, when there is nothing to catch? ^5

Does the trumpet alarm sound in a city, without the people being afraid?  Does evil happen to a city, and Yahweh hasn't done it? ^6

Surely the Lord Yahweh will do nothing, unless he reveals his secret to his servants the prophets. ^7

The lion has roared.  Who will not fear?  The Lord Yahweh has spoken. Who can but prophesy? ^8

Proclaim in the palaces at Ashdod, and in the palaces in the land of Egypt, and say, "Assemble yourselves on the mountains of Samaria, and see what unrest is in her, and what oppression is among them." ^9

"Indeed they don't know to do right," says Yahweh, "Who hoard plunder and loot in their palaces." ^10

Therefore thus says the Lord Yahweh:  "An adversary will overrun the land; and he will pull down your strongholds, and your fortresses will be plundered." ^11

Thus says Yahweh:  "As the shepherd rescues out of the mouth of the lion two legs, or a piece of an ear, so shall the children of [[people/Jacob|Israel]] be rescued who sit in Samaria on the corner of a couch, and on the silken cushions of a bed." ^12

"Listen, and testify against the house of [[people/Jacob|Jacob]]," says the Lord Yahweh, the God of Armies. ^13

"For in the day that I visit the transgressions of Israel on him, I will also visit the altars of Bethel; and the horns of the altar will be cut off, and fall to the ground. ^14

I will strike the winter house with the summer house; and the houses of ivory will perish, and the great houses will have an end," says Yahweh. ^15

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