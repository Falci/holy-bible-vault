---
type: chapter
book: Psalms 
book_id: 19 
chapter: 66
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
## Chapter 66
<<For the Chief Musician.  A song.  A Psalm.>> Make a joyful shout to [[people/YHVH|God]], all the earth! ^1

Sing to the glory of his name!  Offer glory and praise! ^2

Tell [[people/YHVH|God]], "How awesome are your deeds!  Through the greatness of your power, your enemies submit themselves to you. ^3

All the earth will worship you, and will sing to you; they will sing to your name."  Selah. ^4

Come, and see [[people/YHVH|God]]'s deeds--awesome work on behalf of the children of men. ^5

He turned the sea into dry land.  They went through the river on foot.  There, we rejoiced in him. ^6

He rules by his might forever.  His eyes watch the nations. Don't let the rebellious rise up against him.  Selah. ^7

Praise our [[people/YHVH|God]], you peoples!  Make the sound of his praise heard, ^8

who preserves our life among the living, and doesn't allow our feet to be moved. ^9

For you, [[people/YHVH|God]], have tested us.  You have refined us, as silver is refined. ^10

You brought us into prison.  You laid a burden on our backs. ^11

You allowed men to ride over our heads.  We went through fire and through water, but you brought us to the place of abundance. ^12

I will come into your temple with burnt offerings. I will pay my vows to you, ^13

which my lips promised, and my mouth spoke, when I was in distress. ^14

I will offer to you burnt offerings of fat animals, with the offering of rams, I will offer bulls with goats.  Selah. ^15

Come, and hear, all you who fear [[people/YHVH|God]].  I will declare what he has done for my soul. ^16

I cried to him with my mouth.  He was extolled with my tongue. ^17

If I cherished sin in my heart, the [[people/YHVH|Lord]] wouldn't have listened. ^18

But most certainly, [[people/YHVH|God]] has listened.  He has heard the voice of my prayer. ^19

Blessed be [[people/YHVH|God]], who has not turned away my prayer, nor his loving kindness from me. ^20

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