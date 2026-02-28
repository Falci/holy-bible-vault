---
type: chapter
book: Job 
book_id: 18 
chapter: 32
verses: 22
---
# Job 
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
## Chapter 32
So these three men ceased to answer [[people/Job|Job]], because he was righteous in his own eyes. ^1

Then the wrath of [[people/Elihu_5|Elihu]] the son of [[people/Barachel|Barachel]], the Buzite, of the family of [[people/Ram_3|Ram]], was kindled against [[people/Job|Job]].  His wrath was kindled because he justified himself rather than [[people/YHVH|God]]. ^2

Also his wrath was kindled against his three friends, because they had found no answer, and yet had condemned [[people/Job|Job]]. ^3

Now [[people/Elihu_5|Elihu]] had waited to speak to [[people/Job|Job]], because they were elder than he. ^4

When [[people/Elihu_5|Elihu]] saw that there was no answer in the mouth of these three men, his wrath was kindled. ^5

[[people/Elihu_5|Elihu]] the son of [[people/Barachel|Barachel]] the Buzite answered, "I am young, and you are very old; Therefore I held back, and didn't dare show you my opinion. ^6

I said, 'Days should speak, and multitude of years should teach wisdom.' ^7

But there is a spirit in man, and the breath of the [[people/YHVH|Almighty]] gives them understanding. ^8

It is not the great who are wise, nor the aged who understand justice. ^9

Therefore I said, 'Listen to me; I also will show my opinion.' ^10

"Behold, I waited for your words, and I listened for your reasoning, while you searched out what to say. ^11

Yes, I gave you my full attention, but there was no one who convinced [[people/Job|Job]], or who answered his words, among you. ^12

Beware lest you say, 'We have found wisdom, [[people/YHVH|God]] may refute him, not man;' ^13

for he has not directed his words against me; neither will I answer him with your speeches. ^14

"They are amazed.  They answer no more.  They don't have a word to say. ^15

Shall I wait, because they don't speak, because they stand still, and answer no more? ^16

I also will answer my part, and I also will show my opinion. ^17

For I am full of words.  The spirit within me constrains me. ^18

Behold, my breast is as wine which has no vent; like new wineskins it is ready to burst. ^19

I will speak, that I may be refreshed.  I will open my lips and answer. ^20

Please don't let me respect any man's person, neither will I give flattering titles to any man. ^21

For I don't know how to give flattering titles; or else my [[people/YHVH|Maker]] would soon take me away. ^22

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