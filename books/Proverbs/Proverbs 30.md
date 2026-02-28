---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 30
verses: 33
---
# Proverbs 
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
## Chapter 30
The words of [[people/Agur|Agur]] the son of [[people/Jakeh|Jakeh]], the oracle: the man says to [[people/Ithiel_2|Ithiel]], to Ithiel and [[people/Ucal|Ucal]]: ^1

"Surely I am the most ignorant man, and don't have a man's understanding. ^2

I have not learned wisdom, neither do I have the knowledge of the [[people/YHVH|Holy One]]. ^3

Who has ascended up into heaven, and descended?  Who has gathered the wind in his fists?  Who has bound the waters in his garment?  Who has established all the ends of the earth? What is his name, and what is his son's name, if you know? ^4

"Every word of [[people/YHVH|God]] is flawless.  He is a shield to those who take refuge in him. ^5

Don't you add to his words, lest he reprove you, and you be found a liar. ^6

"Two things I have asked of you; don't deny me before I die: ^7

Remove far from me falsehood and lies.  Give me neither poverty nor riches.  Feed me with the food that is needful for me; ^8

lest I be full, deny you, and say, 'Who is Yahweh?' or lest I be poor, and steal, and so dishonor the name of my [[people/YHVH|God]]. ^9

"Don't slander a servant to his master, lest he curse you, and you be held guilty. ^10

There is a generation that curses their father, and doesn't bless their mother. ^11

There is a generation that is pure in their own eyes, yet are not washed from their filthiness. ^12

There is a generation, oh how lofty are their eyes! Their eyelids are lifted up. ^13

There is a generation whose teeth are like swords, and their jaws like knives, to devour the poor from the earth, and the needy from among men. ^14

"The leach has two daughters:  'Give, give.'  "There are three things that are never satisfied; four that don't say, 'Enough:' ^15

Sheol, the barren womb; the earth that is not satisfied with water; and the fire that doesn't say, 'Enough.' ^16

"The eye that mocks at his father, and scorns obedience to his mother:  the ravens of the valley shall pick it out, the young eagles shall eat it. ^17

"There are three things which are too amazing for me, four which I don't understand: ^18

The way of an eagle in the air; the way of a serpent on a rock; the way of a ship in the midst of the sea; and the way of a man with a maiden. ^19

"So is the way of an adulterous woman:  she eats and wipes her mouth, and says, 'I have done nothing wrong.' ^20

"For three things the earth tremble, and under four, it can't bear up: ^21

For a servant when he is king; a fool when he is filled with food; ^22

for an unloved woman when she is married; and a handmaid who is heir to her mistress. ^23

"There are four things which are little on the earth, but they are exceedingly wise: ^24

the ants are not a strong people, yet they provide their food in the summer. ^25

The conies are but a feeble folk, yet make they their houses in the rocks. ^26

The locusts have no king, yet they advance in ranks. ^27

You can catch a lizard with your hands, yet it is in kings' palaces. ^28

"There are three things which are stately in their march, four which are stately in going: ^29

The lion, which is mightiest among animals, and doesn't turn away for any; ^30

the greyhound, the male goat also; and the king against whom there is no rising up. ^31

"If you have done foolishly in lifting up yourself, or if you have thought evil, put your hand over your mouth. ^32

For as the churning of milk brings forth butter, and the wringing of the nose brings forth blood; so the forcing of wrath brings forth strife." ^33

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