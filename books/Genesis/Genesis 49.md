---
type: chapter
book: Genesis 
book_id: 1 
chapter: 49
verses: 33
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
## Chapter 49
[[people/Jacob|Jacob]] called to his sons, and said:  "Gather yourselves together, that I may tell you that which will happen to you in the days to come. ^1

Assemble yourselves, and hear, you sons of [[people/Jacob|Jacob]]. Listen to Israel, your father. ^2

"[[people/Reuben|Reuben]], you are my firstborn, my might, and the beginning of my strength; excelling in dignity, and excelling in power. ^3

Boiling over as water, you shall not excel; because you went up to your father's bed, then defiled it. He went up to my couch. ^4

"[[people/Simeon|Simeon]] and [[people/Levi|Levi]] are brothers.  Their swords are weapons of violence. ^5

My soul, don't come into their council.  My glory, don't be united to their assembly; for in their anger they killed men. In their self-will they hamstrung oxen. ^6

Cursed be their anger, for it was fierce; and their wrath, for it was cruel.  I will divide them in Jacob, and scatter them in Israel. ^7

"[[people/Judah|Judah]], your brothers will praise you.  Your hand will be on the neck of your enemies.  Your father's sons will bow down before you. ^8

[[people/Judah|Judah]] is a lion's cub.  From the prey, my son, you have gone up. He stooped down, he crouched as a lion, as a lioness. Who will rouse him up? ^9

The scepter will not depart from [[people/Judah|Judah]], nor the ruler's staff from between his feet, until he comes to whom it belongs. To him will the obedience of the peoples be. ^10

Binding his foal to the vine, his donkey's colt to the choice vine; he has washed his garments in wine, his robes in the blood of grapes. ^11

His eyes will be red with wine, his teeth white with milk. ^12

"[[people/Zebulun|Zebulun]] will dwell at the haven of the sea.  He will be for a haven of ships.  His border will be on Sidon. ^13

"[[people/Issachar|Issachar]] is a strong donkey, lying down between the saddlebags. ^14

He saw a resting place, that it was good, the land, that it was pleasant.  He bows his shoulder to the burden, and becomes a servant doing forced labor. ^15

"[[people/Dan|Dan]] will judge his people, as one of the tribes of Israel. ^16

[[people/Dan|Dan]] will be a serpent in the way, an adder in the path, That bites the horse's heels, so that his rider falls backward. ^17

I have waited for your salvation, Yahweh. ^18

"A troop will press on [[people/Gad|Gad]], but he will press on their heel. ^19

"[[people/Asher|Asher]]'s food will be rich.  He will yield royal dainties. ^20

"[[people/Naphtali|Naphtali]] is a doe set free, who bears beautiful fawns. ^21

"[[people/Joseph|Joseph]] is a fruitful vine, a fruitful vine by a spring. His branches run over the wall. ^22

The archers have sorely grieved him, shot at him, and persecute him: ^23

But his bow remained strong.  The arms of his hands were made strong, by the hands of the [[people/YHVH|Mighty One of Jacob]], (from there is the shepherd, the stone of Israel), ^24

even by the [[people/YHVH|God]] of your father, who will help you; by the [[people/YHVH|Almighty]], who will bless you, with blessings of heaven above, blessings of the deep that lies below, blessings of the breasts, and of the womb. ^25

The blessings of your father have prevailed above the blessings of your ancestors, above the boundaries of the ancient hills. They will be on the head of [[people/Joseph|Joseph]], on the crown of the head of him who is separated from his brothers. ^26

"[[people/Benjamin|Benjamin]] is a ravenous wolf.  In the morning he will devour the prey.  At evening he will divide the spoil." ^27

All these are the twelve tribes of [[people/Jacob|Israel]], and this is what their father spoke to them and blessed them. He blessed everyone according to his blessing. ^28

He charged them, and said to them, "I am to be gathered to my people. Bury me with my fathers in the cave that is in the field of [[people/Ephron|Ephron]] the Hittite, ^29

in the cave that is in the field of Machpelah, which is before Mamre, in the land of Canaan, which [[people/Abram|Abraham]] bought with the field from [[people/Ephron|Ephron]] the Hittite as a burial place. ^30

There they buried [[people/Abram|Abraham]] and [[people/Sarai|Sarah]], his wife.  There they buried [[people/Isaac|Isaac]] and [[people/Rebekah|Rebekah]], his wife, and there I buried [[people/Leah|Leah]]: ^31

the field and the cave that is therein, which was purchased from the children of [[people/Heth|Heth]]." ^32

When [[people/Jacob|Jacob]] made an end of charging his sons, he gathered up his feet into the bed, and yielded up the spirit, and was gathered to his people. ^33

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