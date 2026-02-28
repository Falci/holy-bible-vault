---
type: chapter
book: Psalms 
book_id: 19 
chapter: 77
verses: 20
---
# Psalms 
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
## Chapter 77
<<For the Chief Musician.  To Jeduthun.  A Psalm by Asaph.>> My cry goes to [[people/YHVH|God]]!  Indeed, I cry to God for help, and for him to listen to me. ^1

In the day of my trouble I sought the [[people/YHVH|Lord]].  My hand was stretched out in the night, and didn't get tired. My soul refused to be comforted. ^2

I remember [[people/YHVH|God]], and I groan.  I complain, and my spirit is overwhelmed.  Selah. ^3

You hold my eyelids open.  I am so troubled that I can't speak. ^4

I have considered the days of old, the years of ancient times. ^5

I remember my song in the night.  I consider in my own heart; my spirit diligently inquires: ^6

"Will the [[people/YHVH|Lord]] reject us forever?  Will he be favorable no more? ^7

Has his loving kindness vanished forever?  Does his promise fail for generations? ^8

Has [[people/YHVH|God]] forgotten to be gracious?  Has he, in anger, withheld his compassion?"  Selah. ^9

Then I thought, "I will appeal to this:  the years of the right hand of [[people/YHVH|the Most High]]." ^10

I will remember Yah's deeds; for I will remember your wonders of old. ^11

I will also meditate on all your work, and consider your doings. ^12

Your way, [[people/YHVH|God]], is in the sanctuary.  What god is great like God? ^13

You are the [[people/YHVH|God]] who does wonders.  You have made your strength known among the peoples. ^14

You have redeemed your people with your arm, the sons of [[people/Jacob|Jacob]] and [[people/Joseph|Joseph]].  Selah. ^15

The waters saw you, [[people/YHVH|God]].  The waters saw you, and they writhed. The depths also convulsed. ^16

The clouds poured out water.  The skies resounded with thunder. Your arrows also flashed around. ^17

The voice of your thunder was in the whirlwind.  The lightnings lit up the world.  The earth trembled and shook. ^18

Your way was through the sea; your paths through the great waters. Your footsteps were not known. ^19

You led your people like a flock, by the hand of [[people/Moses|Moses]] and [[people/Aaron|Aaron]]. ^20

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