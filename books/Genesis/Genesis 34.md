---
type: chapter
book: Genesis 
book_id: 1 
chapter: 34
verses: 31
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
## Chapter 34
[[people/Dinah|Dinah]], the daughter of [[people/Leah|Leah]], whom she bore to [[people/Jacob|Jacob]], went out to see the daughters of the land. ^1

[[people/Shechem|Shechem]] the son of [[people/Hamor|Hamor]] the Hivite, the prince of the land, saw her. He took her, lay with her, and humbled her. ^2

His soul joined to [[people/Dinah|Dinah]], the daughter of [[people/Jacob|Jacob]], and he loved the young lady, and spoke kindly to the young lady. ^3

[[people/Shechem|Shechem]] spoke to his father, [[people/Hamor|Hamor]], saying, "Get me this young lady as a wife." ^4

Now [[people/Jacob|Jacob]] heard that he had defiled [[people/Dinah|Dinah]], his daughter; and his sons were with his livestock in the field. Jacob held his peace until they came. ^5

[[people/Hamor|Hamor]] the father of [[people/Shechem|Shechem]] went out to [[people/Jacob|Jacob]] to talk with him. ^6

The sons of [[people/Jacob|Jacob]] came in from the field when they heard it. The men were grieved, and they were very angry, because he had done folly in Israel in lying with Jacob's daughter; a which thing ought not to be done. ^7

[[people/Hamor|Hamor]] talked with them, saying, "The soul of my son, [[people/Shechem|Shechem]], longs for your daughter.  Please give her to him as a wife. ^8

Make marriages with us.  Give your daughters to us, and take our daughters for yourselves. ^9

You shall dwell with us, and the land will be before you. Live and trade in it, and get possessions in it." ^10

[[people/Shechem|Shechem]] said to her father and to her brothers, "Let me find favor in your eyes, and whatever you will tell me I will give. ^11

Ask me a great amount for a dowry, and I will give whatever you ask of me, but give me the young lady as a wife." ^12

The sons of [[people/Jacob|Jacob]] answered [[people/Shechem|Shechem]] and [[people/Hamor|Hamor]] his father with deceit, and spoke, because he had defiled [[people/Dinah|Dinah]] their sister, ^13

and said to them, "We can't do this thing, to give our sister to one who is uncircumcised; for that is a reproach to us. ^14

Only on this condition will we consent to you.  If you will be as we are, that every male of you be circumcised; ^15

then will we give our daughters to you, and we will take your daughters to us, and we will dwell with you, and we will become one people. ^16

But if you will not listen to us, to be circumcised, then we will take our sister,{Hebrew has, literally, "daughter"} and we will be gone." ^17

Their words pleased [[people/Hamor|Hamor]] and [[people/Shechem|Shechem]], Hamor's son. ^18

The young man didn't wait to do this thing, because he had delight in [[people/Jacob|Jacob]]'s daughter, and he was honored above all the house of his father. ^19

[[people/Hamor|Hamor]] and [[people/Shechem|Shechem]], his son, came to the gate of their city, and talked with the men of their city, saying, ^20

"These men are peaceful with us.  Therefore let them live in the land and trade in it.  For behold, the land is large enough for them. Let us take their daughters to us for wives, and let us give them our daughters. ^21

Only on this condition will the men consent to us to live with us, to become one people, if every male among us is circumcised, as they are circumcised. ^22

Won't their livestock and their possessions and all their animals be ours?  Only let us give our consent to them, and they will dwell with us." ^23

All who went out of the gate of his city listened to [[people/Hamor|Hamor]], and to [[people/Shechem|Shechem]] his son; and every male was circumcised, all who went out of the gate of his city. ^24

It happened on the third day, when they were sore, that two of [[people/Jacob|Jacob]]'s sons, [[people/Simeon|Simeon]] and [[people/Levi|Levi]], [[people/Dinah|Dinah]]'s brothers, each took his sword, came upon the unsuspecting city, and killed all the males. ^25

They killed [[people/Hamor|Hamor]] and [[people/Shechem|Shechem]], his son, with the edge of the sword, and took [[people/Dinah|Dinah]] out of Shechem's house, and went away. ^26

[[people/Jacob|Jacob]]'s sons came on the dead, and plundered the city, because they had defiled their sister. ^27

They took their flocks, their herds, their donkeys, that which was in the city, that which was in the field, ^28

and all their wealth.  They took captive all their little ones and their wives, and took as plunder everything that was in the house. ^29

[[people/Jacob|Jacob]] said to [[people/Simeon|Simeon]] and [[people/Levi|Levi]], "You have troubled me, to make me odious to the inhabitants of the land, among the Canaanites and the Perizzites.  I am few in number. They will gather themselves together against me and strike me, and I will be destroyed, I and my house." ^30

They said, "Should he deal with our sister as with a prostitute?" ^31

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