---
type: chapter
book: Psalms 
book_id: 19 
chapter: 102
verses: 28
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
## Chapter 102
<<A Prayer of the afflicted, when he is overwhelmed and pours out his complaint before Yahweh.>> Hear my prayer, Yahweh!  Let my cry come to you. ^1

Don't hide your face from me in the day of my distress. Turn your ear to me.  Answer me quickly in the day when I call. ^2

For my days consume away like smoke.  My bones are burned as a firebrand. ^3

My heart is blighted like grass, and withered, for I forget to eat my bread. ^4

By reason of the voice of my groaning, my bones stick to my skin. ^5

I am like a pelican of the wilderness.  I have become as an owl of the waste places. ^6

I watch, and have become like a sparrow that is alone on the housetop. ^7

My enemies reproach me all day.  Those who are mad at me use my name as a curse. ^8

For I have eaten ashes like bread, and mixed my drink with tears, ^9

Because of your indignation and your wrath, for you have taken me up, and thrown me away. ^10

My days are like a long shadow.  I have withered like grass. ^11

But you, Yahweh, will abide forever; your renown endures to all generations. ^12

You will arise and have mercy on Zion; for it is time to have pity on her.  Yes, the set time has come. ^13

For your servants take pleasure in her stones, and have pity on her dust. ^14

So the nations will fear the name of Yahweh; all the kings of the earth your glory. ^15

For Yahweh has built up Zion.  He has appeared in his glory. ^16

He has responded to the prayer of the destitute, and has not despised their prayer. ^17

This will be written for the generation to come. A people which will be created will praise Yah. ^18

For he has looked down from the height of his sanctuary. From heaven, Yahweh saw the earth; ^19

to hear the groans of the prisoner; to free those who are condemned to death; ^20

that men may declare the name of Yahweh in Zion, and his praise in Jerusalem; ^21

when the peoples are gathered together, the kingdoms, to serve Yahweh. ^22

He weakened my strength along the course.  He shortened my days. ^23

I said, "My [[people/YHVH|God]], don't take me away in the midst of my days. Your years are throughout all generations. ^24

Of old, you laid the foundation of the earth.  The heavens are the work of your hands. ^25

They will perish, but you will endure.  Yes, all of them will wear out like a garment.  You will change them like a cloak, and they will be changed. ^26

But you are the same.  Your years will have no end. ^27

The children of your servants will continue.  Their seed will be established before you." ^28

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