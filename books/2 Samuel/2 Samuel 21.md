---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 21
verses: 22
---
# 2 Samuel 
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
There was a famine in the days of [[people/David|David]] three years, year after year; and David sought the face of Yahweh. Yahweh said, It is for [[people/Saul|Saul]], and for his bloody house, because he put to death the Gibeonites. ^1

The king called the Gibeonites, and said to them (now the Gibeonites were not of the children of Israel, but of the remnant of the Amorites; and the children of Israel had sworn to them: and [[people/Saul|Saul]] sought to kill them in his zeal for the children of Israel and Judah); ^2

and [[people/David|David]] said to the Gibeonites, What shall I do for you? And with what shall I make atonement, that you may bless the inheritance of Yahweh? ^3

The Gibeonites said to him, It is no matter of silver or gold between us and [[people/Saul|Saul]], or his house; neither is it for us to put any man to death in Israel.  He said, What you shall say, that will I do for you. ^4

They said to the king, The man who consumed us, and who devised against us, [that] we should be destroyed from remaining in any of the borders of Israel, ^5

let seven men of his sons be delivered to us, and we will hang them up to Yahweh in Gibeah of [[people/Saul|Saul]], the chosen of Yahweh. The king said, I will give them. ^6

But the king spared [[people/Mephibosheth|Mephibosheth]], the son of [[people/Jonathan_2|Jonathan]] the son of [[people/Saul|Saul]], because of Yahweh's oath that was between them, between [[people/David|David]] and Jonathan the son of Saul. ^7

But the king took the two sons of [[people/Rizpah|Rizpah]] the daughter of [[people/Aiah_2|Aiah]], whom she bore to [[people/Saul|Saul]], [[people/Armoni|Armoni]] and [[people/Mephibosheth_2|Mephibosheth]]; and the five sons of Michal the daughter of Saul, whom she bore to [[people/Adriel|Adriel]] the son of [[people/Barzillai_2|Barzillai]] the Meholathite: ^8

He delivered them into the hands of the Gibeonites, and they hanged them in the mountain before Yahweh, and they fell [all] seven together.  They were put to death in the days of harvest, in the first days, at the beginning of barley harvest. ^9

[[people/Rizpah|Rizpah]] the daughter of [[people/Aiah_2|Aiah]] took sackcloth, and spread it for her on the rock, from the beginning of harvest until water was poured on them from the sky; and she allowed neither the birds of the sky to rest on them by day, nor the animals of the field by night. ^10

It was told [[people/David|David]] what [[people/Rizpah|Rizpah]] the daughter of [[people/Aiah_2|Aiah]], the concubine of [[people/Saul|Saul]], had done. ^11

[[people/David|David]] went and took the bones of [[people/Saul|Saul]] and the bones of [[people/Jonathan_2|Jonathan]] his son from the men of Jabesh Gilead, who had stolen them from the street of Beth Shan, where the Philistines had hanged them, in the day that the Philistines killed Saul in Gilboa; ^12

and he brought up from there the bones of [[people/Saul|Saul]] and the bones of [[people/Jonathan_2|Jonathan]] his son:  and they gathered the bones of those who were hanged. ^13

They buried the bones of [[people/Saul|Saul]] and [[people/Jonathan_2|Jonathan]] his son in the country of Benjamin in Zela, in the tomb of [[people/Kish|Kish]] his father: and they performed all that the king commanded. After that [[people/YHVH|God]] was entreated for the land. ^14

The Philistines had war again with Israel; and [[people/David|David]] went down, and his servants with him, and fought against the Philistines. David grew faint; ^15

and Ishbibenob, who was of the sons of the giant, the weight of whose spear was three hundred [shekels] of brass in weight, he being girded with a new [sword], thought to have slain [[people/David|David]]. ^16

But [[people/Abishai|Abishai]] the son of [[people/Zeruiah|Zeruiah]] helped him, and struck the Philistine, and killed him.  Then the men of [[people/David|David]] swore to him, saying, You shall go no more out with us to battle, that you don't quench the lamp of Israel. ^17

It came to pass after this, that there was again war with the Philistines at Gob:  then [[people/Sibbecai|Sibbecai]] the Hushathite killed [[people/Saph|Saph]], who was of the sons of the giant. ^18

There was again war with the Philistines at Gob; and [[people/Elhanan|Elhanan]] the son of Jaareoregim the Bethlehemite killed [[people/Goliath|Goliath]] the Gittite's brother, the staff of whose spear was like a weaver's beam. ^19

There was again war at Gath, where was a man of great stature, who had on every hand six fingers, and on every foot six toes, four and twenty in number; and he also was born to the giant. ^20

When he defied Israel, [[people/Jonathan_4|Jonathan]] the son of [[people/Shammah_2|Shimei]], [[people/David|David]]'s brother, killed him. ^21

These four were born to the giant in Gath; and they fell by the hand of [[people/David|David]], and by the hand of his servants. ^22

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