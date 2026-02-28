---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 43
verses: 13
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
## Chapter 43
It happened that, when [[people/Jeremiah_6|Jeremiah]] had made an end of speaking to all the people all the words of Yahweh their God, with which Yahweh their God had sent him to them, even all these words, ^1

then spoke [[people/Azariah_17|Azariah]] the son of [[people/Hoshaiah_2|Hoshaiah]], and [[people/Johanan|Johanan]] the son of [[people/Kareah|Kareah]], and all the proud men, saying to [[people/Jeremiah_6|Jeremiah]], You speak falsely: Yahweh our God has not sent you to say, You shall not go into Egypt to sojourn there; ^2

but [[people/Baruch_4|Baruch]] the son of [[people/Neriah|Neriah]] sets you on against us, to deliver us into the hand of the Chaldeans, that they may put us to death, and carry us away captive to Babylon. ^3

So [[people/Johanan|Johanan]] the son of [[people/Kareah|Kareah]], and all the captains of the forces, and all the people, didn't obey the voice of Yahweh, to dwell in the land of Judah. ^4

But [[people/Johanan|Johanan]] the son of [[people/Kareah|Kareah]], and all the captains of the forces, took all the remnant of Judah, who were returned from all the nations where they had been driven, to sojourn in the land of Judah; ^5

the men, and the women, and the children, and the king's daughters, and every person who [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard had left with [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]], the son of [[people/Shaphan|Shaphan]]; and [[people/Jeremiah_6|Jeremiah]] the prophet, and [[people/Baruch_4|Baruch]] the son of [[people/Neriah|Neriah]]; ^6

and they came into the land of Egypt; for they didn't obey the voice of Yahweh:  and they came to Tahpanhes. ^7

Then came the word of Yahweh to [[people/Jeremiah_6|Jeremiah]] in Tahpanhes, saying, ^8

Take great stones in your hand, and hide them in mortar in the brick work, which is at the entry of [[people/Pharaoh_8|Pharaoh]]'s house in Tahpanhes, in the sight of the men of Judah; ^9

and tell them, Thus says Yahweh of Armies, the [[people/YHVH|God of Israel]]:  Behold, I will send and take [[people/Nebuchadnezzar|Nebuchadnezzar]] the king of Babylon, my servant, and will set his throne on these stones that I have hidden; and he shall spread his royal pavilion over them. ^10

He shall come, and shall strike the land of Egypt; such as are for death [shall be given] to death, and such as are for captivity to captivity, and such as are for the sword to the sword. ^11

I will kindle a fire in the houses of the gods of Egypt; and he shall burn them, and carry them away captive: and he shall array himself with the land of Egypt, as a shepherd puts on his garment; and he shall go forth from there in peace. ^12

He shall also break the pillars of Beth Shemesh, that is in the land of Egypt; and the houses of the gods of Egypt shall he burn with fire. ^13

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