---
type: chapter
book: Genesis 
book_id: 1 
chapter: 9
verses: 29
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
## Chapter 9
[[people/YHVH|God]] blessed [[people/Noah|Noah]] and his sons, and said to them, "Be fruitful, and multiply, and replenish the earth. ^1

The fear of you and the dread of you will be on every animal of the earth, and on every bird of the sky. Everything that the ground teems with, and all the fish of the sea are delivered into your hand. ^2

Every moving thing that lives will be food for you. As the green herb, I have given everything to you. ^3

But flesh with the life of it, the blood of it, you shall not eat. ^4

I will surely require your blood of your lives. At the hand of every animal I will require it. At the hand of man, even at the hand of every man's brother, I will require the life of man. ^5

Whoever sheds man's blood, his blood will be shed by man, for [[people/YHVH|God]] made man in his own image. ^6

Be fruitful and multiply.  Bring forth abundantly in the earth, and multiply in it." ^7

[[people/YHVH|God]] spoke to [[people/Noah|Noah]] and to his sons with him, saying, ^8

"As for me, behold, I establish my covenant with you, and with your offspring after you, ^9

and with every living creature that is with you:  the birds, the livestock, and every animal of the earth with you, of all that go out of the ship, even every animal of the earth. ^10

I will establish my covenant with you:  all flesh will not be cut off any more by the waters of the flood, neither will there ever again be a flood to destroy the earth." ^11

[[people/YHVH|God]] said, "This is the token of the covenant which I make between me and you and every living creature that is with you, for perpetual generations: ^12

I set my rainbow in the cloud, and it will be for a sign of a covenant between me and the earth. ^13

It will happen, when I bring a cloud over the earth, that the rainbow will be seen in the cloud, ^14

and I will remember my covenant, which is between me and you and every living creature of all flesh, and the waters will no more become a flood to destroy all flesh. ^15

The rainbow will be in the cloud.  I will look at it, that I may remember the everlasting covenant between [[people/YHVH|God]] and every living creature of all flesh that is on the earth." ^16

[[people/YHVH|God]] said to [[people/Noah|Noah]], "This is the token of the covenant which I have established between me and all flesh that is on the earth." ^17

The sons of [[people/Noah|Noah]] who went forth from the ship were [[people/Shem|Shem]], [[people/Ham|Ham]], and [[people/Japheth|Japheth]].  Ham is the father of [[people/Canaan|Canaan]]. ^18

These three were the sons of [[people/Noah|Noah]], and from these, the whole earth was populated. ^19

[[people/Noah|Noah]] began to be a farmer, and planted a vineyard. ^20

He drank of the wine and got drunk.  He was uncovered within his tent. ^21

[[people/Ham|Ham]], the father of [[people/Canaan|Canaan]], saw the nakedness of his father, and told his two brothers outside. ^22

[[people/Shem|Shem]] and [[people/Japheth|Japheth]] took a garment, and laid it on both their shoulders, went in backwards, and covered the nakedness of their father. Their faces were backwards, and they didn't see their father's nakedness. ^23

[[people/Noah|Noah]] awoke from his wine, and knew what his youngest son had done to him. ^24

He said, "[[people/Canaan|Canaan]] is cursed.  He will be servant of servants to his brothers." ^25

He said, "Blessed be Yahweh, the [[people/YHVH|God of Shem]].  Let [[people/Canaan|Canaan]] be his servant. ^26

May [[people/YHVH|God]] enlarge [[people/Japheth|Japheth]].  Let him dwell in the tents of [[people/Shem|Shem]]. Let [[people/Canaan|Canaan]] be his servant." ^27

[[people/Noah|Noah]] lived three hundred fifty years after the flood. ^28

All the days of [[people/Noah|Noah]] were nine hundred fifty years, then he died. ^29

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