---
type: chapter
book: Nehemiah 
book_id: 16 
chapter: 4
verses: 23
---
# Nehemiah 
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
## Chapter 4
But it happened that when [[people/Sanballat|Sanballat]] heard that we were building the wall, he was angry, and took great indignation, and mocked the Jews. ^1

He spoke before his brothers and the army of Samaria, and said, What are these feeble Jews doing? will they fortify themselves? will they sacrifice? will they make an end in a day? will they revive the stones out of the heaps of rubbish, seeing they are burned? ^2

Now [[people/Tobiah_2|Tobiah]] the Ammonite was by him, and he said, Even that which they are building, if a fox go up, he shall break down their stone wall. ^3

Hear, our [[people/YHVH|God]]; for we are despised:  and turn back their reproach on their own head, and give them up for a spoil in a land of captivity; ^4

and don't cover their iniquity, and don't let their sin be blotted out from before you; for they have provoked [you] to anger before the builders. ^5

So we built the wall; and all the wall was joined together to half [the height] of it:  for the people had a mind to work. ^6

But it happened that when [[people/Sanballat|Sanballat]], [[people/Tobiah_2|Tobiah]], the Arabians, the Ammonites, and the Ashdodites heard that the repairing of the walls of Jerusalem went forward, [and] that the breaches began to be stopped, then they were very angry; ^7

and they conspired all of them together to come and fight against Jerusalem, and to cause confusion therein. ^8

But we made our prayer to our [[people/YHVH|God]], and set a watch against them day and night, because of them. ^9

Judah said, The strength of the bearers of burdens is decayed, and there is much rubbish; so that we are not able to build the wall. ^10

Our adversaries said, They shall not know, neither see, until we come into the midst of them, and kill them, and cause the work to cease. ^11

It happened that when the Jews who lived by them came, they said to us ten times from all places, You must return to us. ^12

Therefore set I in the lowest parts of the space behind the wall, in the open places, I set [there] the people after their families with their swords, their spears, and their bows. ^13

I looked, and rose up, and said to the nobles, and to the rulers, and to the rest of the people, Don't be you afraid of them: remember the [[people/YHVH|Lord]], who is great and awesome, and fight for your brothers, your sons, and your daughters, your wives, and your houses. ^14

It happened, when our enemies heard that it was known to us, and [[people/YHVH|God]] had brought their counsel to nothing, that we returned all of us to the wall, everyone to his work. ^15

It happened from that time forth, that half of my servants worked in the work, and half of them held the spears, the shields, and the bows, and the coats of mail; and the rulers were behind all the house of Judah. ^16

They all built the wall and those who bore burdens loaded themselves; everyone with one of his hands worked in the work, and with the other held his weapon; ^17

and the builders, everyone had his sword girded by his side, and so built.  He who sounded the trumpet was by me. ^18

I said to the nobles, and to the rulers and to the rest of the people, The work is great and large, and we are separated on the wall, one far from another: ^19

in whatever place you hear the sound of the trumpet, resort you there to us; our [[people/YHVH|God]] will fight for us. ^20

So we worked in the work:  and half of them held the spears from the rising of the morning until the stars appeared. ^21

Likewise at the same time said I to the people, Let everyone with his servant lodge within Jerusalem, that in the night they may be a guard to us, and may labor in the day. ^22

So neither I, nor my brothers, nor my servants, nor the men of the guard who followed me, none of us put off our clothes, everyone [went with] his weapon [to] the water. ^23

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