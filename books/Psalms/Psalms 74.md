---
type: chapter
book: Psalms 
book_id: 19 
chapter: 74
verses: 23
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
## Chapter 74
<<A contemplation by Asaph.>> [[people/YHVH|God]], why have you rejected us forever? Why does your anger smolder against the sheep of your pasture? ^1

Remember your congregation, which you purchased of old, which you have redeemed to be the tribe of your inheritance; Mount Zion, in which you have lived. ^2

Lift up your feet to the perpetual ruins, all the evil that the enemy has done in the sanctuary. ^3

Your adversaries have roared in the midst of your assembly. They have set up their standards as signs. ^4

They behaved like men wielding axes, cutting through a thicket of trees. ^5

Now they break all its carved work down with hatchet and hammers. ^6

They have burned your sanctuary to the ground. They have profaned the dwelling place of your Name. ^7

They said in their heart, "We will crush them completely." They have burned up all the places in the land where [[people/YHVH|God]] was worshiped. ^8

We see no miraculous signs.  There is no longer any prophet, neither is there among us anyone who knows how long. ^9

How long, [[people/YHVH|God]], shall the adversary reproach?  Shall the enemy blaspheme your name forever? ^10

Why do you draw back your hand, even your right hand? Take it out of your pocket and consume them! ^11

Yet [[people/YHVH|God]] is my King of old, working salvation in the midst of the earth. ^12

You divided the sea by your strength.  You broke the heads of the sea monsters in the waters. ^13

You broke the heads of Leviathan in pieces.  You gave him as food to people and desert creatures. ^14

You opened up spring and stream.  You dried up mighty rivers. ^15

The day is yours, the night is also yours.  You have prepared the light and the sun. ^16

You have set all the boundaries of the earth.  You have made summer and winter. ^17

Remember this, that the enemy has mocked you, Yahweh. Foolish people have blasphemed your name. ^18

Don't deliver the soul of your dove to wild beasts. Don't forget the life of your poor forever. ^19

Honor your covenant, for haunts of violence fill the dark places of the earth. ^20

Don't let the oppressed return ashamed.  Let the poor and needy praise your name. ^21

Arise, [[people/YHVH|God]]!  Plead your own cause.  Remember how the foolish man mocks you all day. ^22

Don't forget the voice of your adversaries.  The tumult of those who rise up against you ascends continually. ^23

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