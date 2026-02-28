---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 8
verses: 22
---
# Isaiah 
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
## Chapter 8
Yahweh said to me, "Take a large tablet, and write on it with a man's pen, 'For Maher Shalal Hash Baz;{"Maher Shalal Hash Baz" means "quick to the plunder, swift to the spoil."}' ^1

and I will take for myself faithful witnesses to testify: [[people/Urijah|Uriah]] the priest, and [[people/Zechariah_23|Zechariah]] the son of [[people/Jeberechiah|Jeberechiah]]." ^2

I went to the prophetess, and she conceived, and bore a son. Then said Yahweh to me, "Call his name 'Maher Shalal Hash Baz.' ^3

For before the child knows how to say, 'My father,' and, 'My mother,' the riches of Damascus and the spoil of Samaria will be carried away by the king of Assyria." ^4

Yahweh spoke to me yet again, saying, ^5

"Because this people have refused the waters of Shiloah that go softly, and rejoice in [[people/Rezin|Rezin]] and Remaliah's son; ^6

now therefore, behold, the [[people/YHVH|Lord]] brings upon them the mighty flood waters of the River:  the king of Assyria and all his glory. It will come up over all its channels, and go over all its banks. ^7

It will sweep onward into Judah.  It will overflow and pass through; it will reach even to the neck; and the stretching out of its wings will fill the breadth of your land, [[people/Immanuel|Immanuel]]. ^8

Make an uproar, you peoples, and be broken in pieces!  Listen, all you from far countries:  dress for battle, and be shattered! Dress for battle, and be shattered! ^9

Take counsel together, and it will be brought to nothing; speak the word, and it will not stand:  for [[people/YHVH|God]] is with us." ^10

For Yahweh spoke thus to me with a strong hand, and instructed me not to walk in the way of this people, saying, ^11

"Don't say, 'A conspiracy!' concerning all about which this people say, 'A conspiracy!' neither fear their threats, nor be terrorized. ^12

Yahweh of Armies is who you must regard as holy. He is the one you must fear.  He is the one you must dread. ^13

He will be a sanctuary, but for both houses of [[people/Jacob|Israel]], he will be a trap and a snare for the inhabitants of Jerusalem. ^14

Many will stumble over it, fall, be broken, be snared, and be captured." ^15

Wrap up the testimony.  Seal the law among my disciples. ^16

I will wait for Yahweh, who hides his face from the house of [[people/Jacob|Jacob]], and I will look for him. ^17

Behold, I and the children whom Yahweh has given me are for signs and for wonders in Israel from Yahweh of Armies, who dwells in Mount Zion. ^18

When they tell you, "Consult with those who have familiar spirits and with the wizards, who chirp and who mutter:" shouldn't a people consult with their [[people/YHVH|God]]?  Should they consult the dead on behalf of the living? ^19

Turn to the law and to the testimony!  If they don't speak according to this word, surely there is no morning for them. ^20

They will pass through it, sore distressed and hungry; and it will happen that when they are hungry, they will worry, and curse by their king and by their [[people/YHVH|God]].  They will turn their faces upward, ^21

and look to the earth, and see distress, darkness, and the gloom of anguish.  They will be driven into thick darkness. ^22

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