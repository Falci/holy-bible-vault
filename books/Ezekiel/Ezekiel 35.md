---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 35
verses: 15
---
# Ezekiel 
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
## Chapter 35
Moreover the word of Yahweh came to me, saying, ^1

[[people/Ezekiel|Son of man]], set your face against Mount Seir, and prophesy against it, ^2

and tell it, Thus says the Lord Yahweh:  Behold, I am against you, Mount Seir, and I will stretch out my hand against you, and I will make you a desolation and an astonishment. ^3

I will lay your cities waste, and you shall be desolate; and you shall know that I am Yahweh. ^4

Because you have had a perpetual enmity, and have given over the children of Israel to the power of the sword in the time of their calamity, in the time of the iniquity of the end; ^5

therefore, as I live, says the Lord Yahweh, I will prepare you to blood, and blood shall pursue you:  since you have not hated blood, therefore blood shall pursue you. ^6

Thus will I make Mount Seir an astonishment and a desolation; and I will cut off from it him who passes through and him who returns. ^7

I will fill its mountains with its slain:  in your hills and in your valleys and in all your watercourses shall they fall who are slain with the sword. ^8

I will make you a perpetual desolation, and your cities shall not be inhabited; and you shall know that I am Yahweh. ^9

Because you have said, These two nations and these two countries shall be mine, and we will possess it; whereas Yahweh was there: ^10

therefore, as I live, says the Lord Yahweh, I will do according to your anger, and according to your envy which you have shown out of your hatred against them; and I will make myself known among them, when I shall judge you. ^11

You shall know that I, Yahweh, have heard all your insults which you have spoken against the mountains of Israel, saying, They are laid desolate, they are given us to devour. ^12

You have magnified yourselves against me with your mouth, and have multiplied your words against me:  I have heard it. ^13

Thus says the Lord Yahweh:  When the whole earth rejoices, I will make you desolate. ^14

As you did rejoice over the inheritance of the house of [[people/Jacob|Israel]], because it was desolate, so will I do to you: you shall be desolate, Mount Seir, and all Edom, even all of it; and they shall know that I am Yahweh. ^15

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