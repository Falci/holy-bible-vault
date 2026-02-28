---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 24
verses: 10
---
# Jeremiah 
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
## Chapter 24
Yahweh shown me, and behold, two baskets of figs set before the temple of Yahweh, after that [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon had carried away captive [[people/Jehoiachin|Jeconiah]] the son of [[people/Eliakim_2|Jehoiakim]], king of Judah, and the princes of Judah, with the craftsmen and smiths, from Jerusalem, and had brought them to Babylon. ^1

One basket had very good figs, like the figs that are first-ripe; and the other basket had very bad figs, which could not be eaten, they were so bad. ^2

Then said Yahweh to me, What see you, [[people/Jeremiah_6|Jeremiah]]?  I said, Figs; the good figs, very good; and the bad, very bad, that can't be eaten, they are so bad. ^3

The word of Yahweh came to me, saying, ^4

Thus says Yahweh, the God of Israel:  Like these good figs, so will I regard the captives of Judah, whom I have sent out of this place into the land of the Chaldeans, for good. ^5

For I will set my eyes on them for good, and I will bring them again to this land:  and I will build them, and not pull them down; and I will plant them, and not pluck them up. ^6

I will give them a heart to know me, that I am Yahweh: and they shall be my people, and I will be their [[people/YHVH|God]]; for they shall return to me with their whole heart. ^7

As the bad figs, which can't be eaten, they are so bad, surely thus says Yahweh, So will I give up [[people/Mattaniah|Zedekiah]] the king of Judah, and his princes, and the residue of Jerusalem, who remain in this land, and those who dwell in the land of Egypt, ^8

I will even give them up to be tossed back and forth among all the kingdoms of the earth for evil; to be a reproach and a proverb, a taunt and a curse, in all places where I shall drive them. ^9

I will send the sword, the famine, and the pestilence, among them, until they be consumed from off the land that I gave to them and to their fathers. ^10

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