---
type: chapter
book: Habakkuk 
book_id: 35 
chapter: 1
verses: 17
---
# Habakkuk 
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
## Chapter 1
The oracle which [[people/Habakkuk|Habakkuk]] the prophet saw. ^1

Yahweh, how long will I cry, and you will not hear? I cry out to you "Violence!" and will you not save? ^2

Why do you show me iniquity, and look at perversity? For destruction and violence are before me.  There is strife, and contention rises up. ^3

Therefore the law is paralyzed, and justice never goes forth; for the wicked surround the righteous; therefore justice goes forth perverted. ^4

"Look among the nations, watch, and wonder marvelously; for I am working a work in your days, which you will not believe though it is told you. ^5

For, behold, I raise up the Chaldeans, that bitter and hasty nation, that march through the breadth of the earth, to possess dwelling places that are not theirs. ^6

They are feared and dreaded.  Their judgment and their dignity proceed from themselves. ^7

Their horses also are swifter than leopards, and are more fierce than the evening wolves.  Their horsemen press proudly on. Yes, their horsemen come from afar.  They fly as an eagle that hurries to devour. ^8

All of them come for violence.  Their hordes face the desert. He gathers prisoners like sand. ^9

Yes, he scoffs at kings, and princes are a derision to him. He laughs at every stronghold, for he builds up an earthen ramp, and takes it. ^10

Then he sweeps by like the wind, and goes on.  He is indeed guilty, whose strength is his god." ^11

Aren't you from everlasting, Yahweh my God, my [[people/YHVH|Holy One]]?  We will not die.  Yahweh, you have appointed him for judgment. You, Rock, have established him to punish. ^12

You who have purer eyes than to see evil, and who cannot look on perversity, why do you tolerate those who deal treacherously, and keep silent when the wicked swallows up the man who is more righteous than he, ^13

and make men like the fish of the sea, like the creeping things, that have no ruler over them? ^14

He takes up all of them with the hook.  He catches them in his net, and gathers them in his dragnet.  Therefore he rejoices and is glad. ^15

Therefore he sacrifices to his net, and burns incense to his dragnet, because by them his life is luxurious, and his food is good. ^16

Will he therefore continually empty his net, and kill the nations without mercy? ^17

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