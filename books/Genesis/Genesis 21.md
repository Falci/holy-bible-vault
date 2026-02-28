---
type: chapter
book: Genesis 
book_id: 1 
chapter: 21
verses: 34
---
# Genesis 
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
## Chapter 21
Yahweh visited [[people/Sarai|Sarah]] as he had said, and Yahweh did to Sarah as he had spoken. ^1

[[people/Sarai|Sarah]] conceived, and bore [[people/Abram|Abraham]] a son in his old age, at the set time of which [[people/YHVH|God]] had spoken to him. ^2

[[people/Abram|Abraham]] called his son who was born to him, whom [[people/Sarai|Sarah]] bore to him, [[people/Isaac|Isaac]].{Isaac means "He laughs."} ^3

[[people/Abram|Abraham]] circumcised his son, [[people/Isaac|Isaac]], when he was eight days old, as [[people/YHVH|God]] had commanded him. ^4

[[people/Abram|Abraham]] was one hundred years old when his son, [[people/Isaac|Isaac]], was born to him. ^5

[[people/Sarai|Sarah]] said, "[[people/YHVH|God]] has made me laugh.  Everyone who hears will laugh with me." ^6

She said, "Who would have said to [[people/Abram|Abraham]], that [[people/Sarai|Sarah]] would nurse children?  For I have borne him a son in his old age." ^7

The child grew, and was weaned.  [[people/Abram|Abraham]] made a great feast on the day that [[people/Isaac|Isaac]] was weaned. ^8

[[people/Sarai|Sarah]] saw the son of [[people/Hagar|Hagar]] the Egyptian, whom she had borne to [[people/Abram|Abraham]], mocking. ^9

Therefore she said to [[people/Abram|Abraham]], "Cast out this handmaid and her son! For the son of this handmaid will not be heir with my son, [[people/Isaac|Isaac]]." ^10

The thing was very grievous in [[people/Abram|Abraham]]'s sight on account of his son. ^11

[[people/YHVH|God]] said to [[people/Abram|Abraham]], "Don't let it be grievous in your sight because of the boy, and because of your handmaid. In all that [[people/Sarai|Sarah]] says to you, listen to her voice. For from [[people/Isaac|Isaac]] will your seed be called. ^12

I will also make a nation of the son of the handmaid, because he is your seed." ^13

[[people/Abram|Abraham]] rose up early in the morning, and took bread and a bottle of water, and gave it to [[people/Hagar|Hagar]], putting it on her shoulder; and gave her the child, and sent her away.  She departed, and wandered in the wilderness of Beersheba. ^14

The water in the bottle was spent, and she cast the child under one of the shrubs. ^15

She went and sat down opposite him, a good way off, about a bow shot away.  For she said, "Don't let me see the death of the child." She sat over against him, and lifted up her voice, and wept. ^16

[[people/YHVH|God]] heard the voice of the boy.  The angel of God called to [[people/Hagar|Hagar]] out of the sky, and said to her, "What ails you, Hagar?  Don't be afraid.  For God has heard the voice of the boy where he is. ^17

Get up, lift up the boy, and hold him in your hand. For I will make him a great nation." ^18

[[people/YHVH|God]] opened her eyes, and she saw a well of water.  She went, filled the bottle with water, and gave the boy drink. ^19

[[people/YHVH|God]] was with the boy, and he grew.  He lived in the wilderness, and became, as he grew up, an archer. ^20

He lived in the wilderness of Paran.  His mother took a wife for him out of the land of Egypt. ^21

It happened at that time, that Abimelech and [[people/Phicol|Phicol]] the captain of his army spoke to [[people/Abram|Abraham]], saying, "[[people/YHVH|God]] is with you in all that you do. ^22

Now, therefore, swear to me here by [[people/YHVH|God]] that you will not deal falsely with me, nor with my son, nor with my son's son. But according to the kindness that I have done to you, you shall do to me, and to the land in which you have lived as a foreigner." ^23

[[people/Abram|Abraham]] said, "I will swear." ^24

[[people/Abram|Abraham]] complained to Abimelech because of a water well, which Abimelech's servants had violently taken away. ^25

Abimelech said, "I don't know who has done this thing. Neither did you tell me, neither did I hear of it, until today." ^26

[[people/Abram|Abraham]] took sheep and oxen, and gave them to Abimelech. Those two made a covenant. ^27

[[people/Abram|Abraham]] set seven ewe lambs of the flock by themselves. ^28

Abimelech said to [[people/Abram|Abraham]], "What do these seven ewe lambs which you have set by themselves mean?" ^29

He said, "You shall take these seven ewe lambs from my hand, that it may be a witness to me, that I have dug this well." ^30

Therefore he called that place Beersheba,{Beersheba can mean "well of the oath" or "well of seven."} because they both swore there. ^31

So they made a covenant at Beersheba.  Abimelech rose up with [[people/Phicol|Phicol]], the captain of his army, and they returned into the land of the Philistines. ^32

Abraham planted a tamarisk tree in Beersheba, and called there on the name of Yahweh, the [[people/YHVH|Everlasting God]]. ^33

[[people/Abram|Abraham]] lived as a foreigner in the land of the Philistines many days. ^34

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