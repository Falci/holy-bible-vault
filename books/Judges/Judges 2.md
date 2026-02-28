---
type: chapter
book: Judges 
book_id: 7 
chapter: 2
verses: 23
---
# Judges 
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
## Chapter 2
The angel of Yahweh came up from Gilgal to Bochim. He said, I made you to go up out of Egypt, and have brought you to the land which I swore to your fathers; and I said, I will never break my covenant with you: ^1

and you shall make no covenant with the inhabitants of this land; you shall break down their altars.  But you have not listened to my voice:  why have you done this? ^2

Therefore I also said, I will not drive them out from before you; but they shall be [as thorns] in your sides, and their gods shall be a snare to you. ^3

It happened, when the angel of Yahweh spoke these words to all the children of [[people/Jacob|Israel]], that the people lifted up their voice, and wept. ^4

They called the name of that place Bochim:  and they sacrificed there to Yahweh. ^5

Now when [[people/Joshua|Joshua]] had sent the people away, the children of [[people/Jacob|Israel]] went every man to his inheritance to possess the land. ^6

The people served Yahweh all the days of [[people/Joshua|Joshua]], and all the days of the elders who outlived Joshua, who had seen all the great work of Yahweh that he had worked for Israel. ^7

[[people/Joshua|Joshua]] the son of [[people/Nun|Nun]], the servant of Yahweh, died, being one hundred ten years old. ^8

They buried him in the border of his inheritance in Timnath Heres, in the hill country of Ephraim, on the north of the mountain of Gaash. ^9

Also all that generation were gathered to their fathers: and there arose another generation after them, who didn't know Yahweh, nor yet the work which he had worked for Israel. ^10

The children of [[people/Jacob|Israel]] did that which was evil in the sight of Yahweh, and served the Baals; ^11

and they forsook Yahweh, the God of their fathers, who brought them out of the land of Egypt, and followed other gods, of the gods of the peoples who were round about them, and bowed themselves down to them:  and they provoked Yahweh to anger. ^12

They forsook Yahweh, and served Baal and the Ashtaroth. ^13

The anger of Yahweh was kindled against Israel, and he delivered them into the hands of spoilers who despoiled them; and he sold them into the hands of their enemies round about, so that they could not any longer stand before their enemies. ^14

Wherever they went out, the hand of Yahweh was against them for evil, as Yahweh had spoken, and as Yahweh had sworn to them: and they were sore distressed. ^15

Yahweh raised up judges, who saved them out of the hand of those who despoiled them. ^16

Yet they didn't listen to their judges; for they played the prostitute after other gods, and bowed themselves down to them: they turned aside quickly out of the way in which their fathers walked, obeying the commandments of Yahweh; [but] they didn't do so. ^17

When Yahweh raised them up judges, then Yahweh was with the judge, and saved them out of the hand of their enemies all the days of the judge:  for it grieved Yahweh because of their groaning by reason of those who oppressed them and vexed them. ^18

But it happened, when the judge was dead, that they turned back, and dealt more corruptly than their fathers, in following other gods to serve them, and to bow down to them; they didn't cease from their doings, nor from their stubborn way. ^19

The anger of Yahweh was kindled against Israel; and he said, Because this nation have transgressed my covenant which I commanded their fathers, and have not listened to my voice; ^20

I also will not henceforth drive out any from before them of the nations that [[people/Joshua|Joshua]] left when he died; ^21

that by them I may prove Israel, whether they will keep the way of Yahweh to walk therein, as their fathers did keep it, or not. ^22

So Yahweh left those nations, without driving them out hastily; neither delivered he them into the hand of [[people/Joshua|Joshua]]. ^23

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