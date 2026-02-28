---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 20
verses: 21
---
# 2 Kings 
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
## Chapter 20
In those days was [[people/Hezekiah|Hezekiah]] sick to death.  [[people/Isaiah|Isaiah]] the prophet the son of [[people/Amoz|Amoz]] came to him, and said to him, Thus says Yahweh, Set your house in order:  for you shall die, and not live. ^1

Then he turned his face to the wall, and prayed to Yahweh, saying, ^2

Remember now, Yahweh, I beg you, how I have walked before you in truth and with a perfect heart, and have done that which is good in your sight.  [[people/Hezekiah|Hezekiah]] wept sore. ^3

It happened, before [[people/Isaiah|Isaiah]] was gone out into the middle part of the city, that the word of Yahweh came to him, saying, ^4

Turn back, and tell [[people/Hezekiah|Hezekiah]] the prince of my people, Thus says Yahweh, the God of [[people/David|David]] your father, I have heard your prayer, I have seen your tears:  behold, I will heal you; on the third day you shall go up to the house of Yahweh. ^5

I will add to your days fifteen years; and I will deliver you and this city out of the hand of the king of Assyria; and I will defend this city for my own sake, and for my servant David's sake. ^6

[[people/Isaiah|Isaiah]] said, Take a cake of figs.  They took and laid it on the boil, and he recovered. ^7

[[people/Hezekiah|Hezekiah]] said to [[people/Isaiah|Isaiah]], What shall be the sign that Yahweh will heal me, and that I shall go up to the house of Yahweh the third day? ^8

[[people/Isaiah|Isaiah]] said, This shall be the sign to you from Yahweh, that Yahweh will do the thing that he has spoken: shall the shadow go forward ten steps, or go back ten steps? ^9

[[people/Hezekiah|Hezekiah]] answered, It is a light thing for the shadow to decline ten steps:  nay, but let the shadow return backward ten steps. ^10

[[people/Isaiah|Isaiah]] the prophet cried to Yahweh; and he brought the shadow ten steps backward, by which it had gone down on the dial of [[people/Ahaz|Ahaz]]. ^11

At that time Berodach [[people/Baladan|Baladan]] the son of Baladan, king of Babylon, sent letters and a present to [[people/Hezekiah|Hezekiah]]; for he had heard that Hezekiah had been sick. ^12

[[people/Hezekiah|Hezekiah]] listened to them, and shown them all the house of his precious things, the silver, and the gold, and the spices, and the precious oil, and the house of his armor, and all that was found in his treasures:  there was nothing in his house, nor in all his dominion, that Hezekiah didn't show them. ^13

Then came [[people/Isaiah|Isaiah]] the prophet to king [[people/Hezekiah|Hezekiah]], and said to him, What said these men? and from whence came they to you? Hezekiah said, They are come from a far country, even from Babylon. ^14

He said, What have they seen in your house?  [[people/Hezekiah|Hezekiah]] answered, All that is in my house have they seen:  there is nothing among my treasures that I have not shown them. ^15

[[people/Isaiah|Isaiah]] said to [[people/Hezekiah|Hezekiah]], Hear the word of Yahweh. ^16

Behold, the days come, that all that is in your house, and that which your fathers have laid up in store to this day, shall be carried to Babylon:  nothing shall be left, says Yahweh. ^17

Of your sons who shall issue from you, whom you shall father, shall they take away; and they shall be eunuchs in the palace of the king of Babylon. ^18

Then said [[people/Hezekiah|Hezekiah]] to [[people/Isaiah|Isaiah]], Good is the word of Yahweh which you have spoken.  He said moreover, Isn't it so, if peace and truth shall be in my days? ^19

Now the rest of the acts of [[people/Hezekiah|Hezekiah]], and all his might, and how he made the pool, and the conduit, and brought water into the city, aren't they written in the book of the chronicles of the kings of Judah? ^20

[[people/Hezekiah|Hezekiah]] slept with his fathers; and [[people/Manasseh_3|Manasseh]] his son reigned in his place. ^21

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