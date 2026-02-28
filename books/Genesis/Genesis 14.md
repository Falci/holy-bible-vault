---
type: chapter
book: Genesis 
book_id: 1 
chapter: 14
verses: 24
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
## Chapter 14
It happened in the days of [[people/Amraphel|Amraphel]], king of Shinar, [[people/Arioch|Arioch]], king of Ellasar, [[people/Chedorlaomer|Chedorlaomer]], king of Elam, and [[people/Tidal|Tidal]], king of Goiim, ^1

that they made war with [[people/Bera|Bera]], king of Sodom, and with [[people/Birsha|Birsha]], king of Gomorrah, [[people/Shinab|Shinab]], king of Admah, and [[people/Shemeber|Shemeber]], king of Zeboiim, and the king of Bela (the same is Zoar). ^2

All these joined together in the valley of Siddim (the same is the Salt Sea). ^3

Twelve years they served [[people/Chedorlaomer|Chedorlaomer]], and in the thirteenth year, they rebelled. ^4

In the fourteenth year [[people/Chedorlaomer|Chedorlaomer]] came, and the kings who were with him, and struck the Rephaim in Ashteroth Karnaim, and the Zuzim in Ham, and the Emim in Shaveh Kiriathaim, ^5

and the Horites in their Mount Seir, to Elparan, which is by the wilderness. ^6

They returned, and came to En Mishpat (the same is Kadesh), and struck all the country of the Amalekites, and also the Amorites, that lived in Hazazon Tamar. ^7

The king of Sodom, and the king of Gomorrah, and the king of Admah, and the king of Zeboiim, and the king of Bela (the same is Zoar) went out; and they set the battle in array against them in the valley of Siddim; ^8

against [[people/Chedorlaomer|Chedorlaomer]] king of Elam, and [[people/Tidal|Tidal]] king of Goiim, and [[people/Amraphel|Amraphel]] king of Shinar, and [[people/Arioch|Arioch]] king of Ellasar; four kings against the five. ^9

Now the valley of Siddim was full of tar pits; and the kings of Sodom and Gomorrah fled, and they fell there, and those who remained fled to the hills. ^10

They took all the goods of Sodom and Gomorrah, and all their food, and went their way. ^11

They took [[people/Lot|Lot]], [[people/Abram|Abram]]'s brother's son, who lived in Sodom, and his goods, and departed. ^12

One who had escaped came and told [[people/Abram|Abram]], the Hebrew. Now he lived by the oaks of [[people/Mamre|Mamre]], the Amorite, brother of [[people/Eshcol|Eshcol]], and brother of [[people/Aner|Aner]]; and these were allies of Abram. ^13

When [[people/Abram|Abram]] heard that his relative was taken captive, he led forth his trained men, born in his house, three hundred and eighteen, and pursued as far as Dan. ^14

He divided himself against them by night, he and his servants, and struck them, and pursued them to Hobah, which is on the left hand of Damascus. ^15

He brought back all the goods, and also brought back his relative, [[people/Lot|Lot]], and his goods, and the women also, and the people. ^16

The king of Sodom went out to meet him, after his return from the slaughter of [[people/Chedorlaomer|Chedorlaomer]] and the kings who were with him, at the valley of Shaveh (that is, the King's Valley). ^17

[[people/Melchizedek|Melchizedek]] king of Salem brought out bread and wine: and he was [[people/Melchizedek|priest of God Most High]]. ^18

He blessed him, and said, "Blessed be [[people/Abram|Abram]] of [[people/YHVH|God Most High]], possessor of heaven and earth: ^19

and blessed be [[people/YHVH|God Most High]], who has delivered your enemies into your hand."  Abram gave him a tenth of all. ^20

The king of Sodom said to [[people/Abram|Abram]], "Give me the people, and take the goods to yourself." ^21

[[people/Abram|Abram]] said to the king of Sodom, "I have lifted up my hand to Yahweh, [[people/YHVH|God Most High]], possessor of heaven and earth, ^22

that I will not take a thread nor a sandal strap nor anything that is yours, lest you should say, 'I have made [[people/Abram|Abram]] rich.' ^23

I will accept nothing from you except that which the young men have eaten, and the portion of the men who went with me: [[people/Aner|Aner]], [[people/Eshcol|Eshcol]], and [[people/Mamre|Mamre]].  Let them take their portion." ^24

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