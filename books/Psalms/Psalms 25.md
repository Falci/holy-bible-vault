---
type: chapter
book: Psalms 
book_id: 19 
chapter: 25
verses: 22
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
## Chapter 25
<<By David.>> To you, Yahweh, do I lift up my soul. ^1

My [[people/YHVH|God]], I have trusted in you.  Don't let me be shamed. Don't let my enemies triumph over me. ^2

Yes, no one who waits for you shall be shamed.  They shall be shamed who deal treacherously without cause. ^3

Show me your ways, Yahweh.  Teach me your paths. ^4

Guide me in your truth, and teach me, For you are the [[people/YHVH|God of my salvation]], I wait for you all day long. ^5

Yahweh, remember your tender mercies and your loving kindness, for they are from old times. ^6

Don't remember the sins of my youth, nor my transgressions. Remember me according to your loving kindness, for your goodness' sake, Yahweh. ^7

Good and upright is Yahweh, therefore he will instruct sinners in the way. ^8

He will guide the humble in justice.  He will teach the humble his way. ^9

All the paths of Yahweh are loving kindness and truth to such as keep his covenant and his testimonies. ^10

For your name's sake, Yahweh, pardon my iniquity, for it is great. ^11

What man is he who fears Yahweh?  He shall instruct him in the way that he shall choose. ^12

His soul shall dwell at ease.  His seed shall inherit the land. ^13

The friendship of Yahweh is with those who fear him. He will show them his covenant. ^14

My eyes are ever on Yahweh, for he will pluck my feet out of the net. ^15

Turn to me, and have mercy on me, for I am desolate and afflicted. ^16

The troubles of my heart are enlarged.  Oh bring me out of my distresses. ^17

Consider my affliction and my travail.  Forgive all my sins. ^18

Consider my enemies, for they are many.  They hate me with cruel hatred. ^19

Oh keep my soul, and deliver me.  Let me not be disappointed, for I take refuge in you. ^20

Let integrity and uprightness preserve me, for I wait for you. ^21

Redeem Israel, [[people/YHVH|God]], out all of his troubles. ^22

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