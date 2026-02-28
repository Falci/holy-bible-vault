---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 11
verses: 43
---
# 1 Kings 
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
## Chapter 11
Now king Solomon loved many foreign women, together with the daughter of Pharaoh, women of the Moabites, Ammonites, Edomites, Sidonians, and Hittites; ^1

of the nations concerning which Yahweh said to the children of [[people/Jacob|Israel]], You shall not go among them, neither shall they come among you; for surely they will turn away your heart after their gods:  [[people/Solomon|Solomon]] joined to these in love. ^2

He had seven hundred wives, princesses, and three hundred concubines; and his wives turned away his heart. ^3

For it happened, when [[people/Solomon|Solomon]] was old, that his wives turned away his heart after other gods; and his heart was not perfect with Yahweh his God, as was the heart of [[people/David|David]] his father. ^4

For [[people/Solomon|Solomon]] went after Ashtoreth the goddess of the Sidonians, and after Milcom the abomination of the Ammonites. ^5

[[people/Solomon|Solomon]] did that which was evil in the sight of Yahweh, and didn't go fully after Yahweh, as did [[people/David|David]] his father. ^6

Then did [[people/Solomon|Solomon]] build a high place for Chemosh the abomination of Moab, on the mountain that is before Jerusalem, and for Molech the abomination of the children of Ammon. ^7

So did he for all his foreign wives, who burnt incense and sacrificed to their gods. ^8

Yahweh was angry with [[people/Solomon|Solomon]], because his heart was turned away from Yahweh, the God of Israel, who had appeared to him twice, ^9

and had commanded him concerning this thing, that he should not go after other gods:  but he didn't keep that which Yahweh commanded. ^10

Therefore Yahweh said to [[people/Solomon|Solomon]], Because this is done of you, and you have not kept my covenant and my statutes, which I have commanded you, I will surely tear the kingdom from you, and will give it to your servant. ^11

Notwithstanding in your days I will not do it, for [[people/David|David]] your father's sake:  but I will tear it out of the hand of your son. ^12

However I will not tear away all the kingdom; but I will give one tribe to your son, for David my servant's sake, and for Jerusalem's sake which I have chosen. ^13

Yahweh raised up an adversary to [[people/Solomon|Solomon]], [[people/Hadad_3|Hadad]] the Edomite: he was of the king's seed in Edom. ^14

For it happened, when [[people/David|David]] was in Edom, and [[people/Joab|Joab]] the captain of the army was gone up to bury the slain, and had struck every male in Edom ^15

(for [[people/Joab|Joab]] and all Israel remained there six months, until he had cut off every male in Edom); ^16

that [[people/Hadad_3|Hadad]] fled, he and certain Edomites of his father's servants with him, to go into Egypt, Hadad being yet a little child. ^17

They arose out of Midian, and came to Paran; and they took men with them out of Paran, and they came to Egypt, to [[people/Pharaoh_5|Pharaoh]] king of Egypt, who gave him a house, and appointed him food, and gave him land. ^18

[[people/Hadad_3|Hadad]] found great favor in the sight of [[people/Pharaoh_5|Pharaoh]], so that he gave him as wife the sister of his own wife, the sister of [[people/Tahpenes|Tahpenes]] the queen. ^19

The sister of [[people/Tahpenes|Tahpenes]] bore him [[people/Genubath|Genubath]] his son, whom Tahpenes weaned in [[people/Pharaoh_5|Pharaoh]]'s house; and Genubath was in Pharaoh's house among the sons of Pharaoh. ^20

When [[people/Hadad_3|Hadad]] heard in Egypt that [[people/David|David]] slept with his fathers, and that [[people/Joab|Joab]] the captain of the army was dead, Hadad said to [[people/Pharaoh_5|Pharaoh]], Let me depart, that I may go to my own country. ^21

Then [[people/Pharaoh_5|Pharaoh]] said to him, But what have you lacked with me, that behold, you seek to go to your own country? He answered, Nothing:  however only let me depart. ^22

[[people/YHVH|God]] raised up [another] adversary to him, [[people/Rezon|Rezon]] the son of [[people/Eliada_2|Eliada]], who had fled from his lord [[people/Hadadezer|Hadadezer]] king of Zobah. ^23

He gathered men to him, and became captain over a troop, when [[people/David|David]] killed them [of Zobah]: and they went to Damascus, and lived therein, and reigned in Damascus. ^24

He was an adversary to Israel all the days of [[people/Solomon|Solomon]], besides the mischief that [[people/Hadad_3|Hadad]] [did]: and he abhorred Israel, and reigned over Syria. ^25

[[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], an Ephraimite of Zeredah, a servant of [[people/Solomon|Solomon]], whose mother's name was [[people/Zeruah|Zeruah]], a widow, he also lifted up his hand against the king. ^26

This was the reason why he lifted up his hand against the king: [[people/Solomon|Solomon]] built Millo, and repaired the breach of the city of [[people/David|David]] his father. ^27

The man [[people/Jeroboam|Jeroboam]] was a mighty man of valor; and [[people/Solomon|Solomon]] saw the young man that he was industrious, and he gave him charge over all the labor of the house of [[people/Joseph|Joseph]]. ^28

It happened at that time, when [[people/Jeroboam|Jeroboam]] went out of Jerusalem, that the prophet [[people/Ahijah|Ahijah]] [[people/Ahijah|the Shilonite]] found him in the way; now [Ahijah] had clad himself with a new garment; and they two were alone in the field. ^29

[[people/Ahijah|Ahijah]] laid hold of the new garment that was on him, and tore it in twelve pieces. ^30

He said to [[people/Jeroboam|Jeroboam]], Take ten pieces; for thus says Yahweh, the God of Israel, Behold, I will tear the kingdom out of the hand of [[people/Solomon|Solomon]], and will give ten tribes to you ^31

(but he shall have one tribe, for my servant David's sake and for Jerusalem's sake, the city which I have chosen out of all the tribes of Israel); ^32

because that they have forsaken me, and have worshiped Ashtoreth the goddess of the Sidonians, Chemosh the god of Moab, and Milcom the god of the children of Ammon; and they have not walked in my ways, to do that which is right in my eyes, and [to keep] my statutes and my ordinances, as did [[people/David|David]] his father. ^33

However I will not take the whole kingdom out of his hand; but I will make him prince all the days of his life, for David my servant's sake whom I chose, who kept my commandments and my statutes; ^34

but I will take the kingdom out of his son's hand, and will give it to you, even ten tribes. ^35

To his son will I give one tribe, that David my servant may have a lamp always before me in Jerusalem, the city which I have chosen me to put my name there. ^36

I will take you, and you shall reign according to all that your soul desires, and shall be king over Israel. ^37

It shall be, if you will listen to all that I command you, and will walk in my ways, and do that which is right in my eyes, to keep my statutes and my commandments, as [[people/David|David]] my servant did; that I will be with you, and will build you a sure house, as I built for David, and will give Israel to you. ^38

I will for this afflict the seed of [[people/David|David]], but not forever. ^39

[[people/Solomon|Solomon]] sought therefore to kill [[people/Jeroboam|Jeroboam]]; but Jeroboam arose, and fled into Egypt, to Shishak king of Egypt, and was in Egypt until the death of Solomon. ^40

Now the rest of the acts of [[people/Solomon|Solomon]], and all that he did, and his wisdom, aren't they written in the book of the acts of Solomon? ^41

The time that [[people/Solomon|Solomon]] reigned in Jerusalem over all Israel was forty years. ^42

[[people/Solomon|Solomon]] slept with his fathers, and was buried in the city of [[people/David|David]] his father:  and [[people/Rehoboam|Rehoboam]] his son reigned in his place. ^43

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