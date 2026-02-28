---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 21
verses: 29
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
## Chapter 21
It happened after these things, that [[people/Naboth|Naboth]] the Jezreelite had a vineyard, which was in Jezreel, hard by the palace of [[people/Ahab|Ahab]] king of Samaria. ^1

[[people/Ahab|Ahab]] spoke to [[people/Naboth|Naboth]], saying, Give me your vineyard, that I may have it for a garden of herbs, because it is near to my house; and I will give you for it a better vineyard than it: or, if it seem good to you, I will give you the worth of it in money. ^2

[[people/Naboth|Naboth]] said to [[people/Ahab|Ahab]], Yahweh forbid it me, that I should give the inheritance of my fathers to you. ^3

[[people/Ahab|Ahab]] came into his house sullen and angry because of the word which [[people/Naboth|Naboth]] the Jezreelite had spoken to him; for he had said, I will not give you the inheritance of my fathers. He laid him down on his bed, and turned away his face, and would eat no bread. ^4

But [[people/Jezebel|Jezebel]] his wife came to him, and said to him, Why is your spirit so sad, that you eat no bread? ^5

He said to her, Because I spoke to [[people/Naboth|Naboth]] the Jezreelite, and said to him, Give me your vineyard for money; or else, if it please you, I will give you [another] vineyard for it: and he answered, I will not give you my vineyard. ^6

[[people/Jezebel|Jezebel]] his wife said to him, Do you now govern the kingdom of Israel? arise, and eat bread, and let your heart be merry: I will give you the vineyard of [[people/Naboth|Naboth]] the Jezreelite. ^7

So she wrote letters in [[people/Ahab|Ahab]]'s name, and sealed them with his seal, and sent the letters to the elders and to the nobles who were in his city, [and] who lived with [[people/Naboth|Naboth]]. ^8

She wrote in the letters, saying, Proclaim a fast, and set [[people/Naboth|Naboth]] on high among the people: ^9

and set two men, base fellows, before him, and let them testify against him, saying, You did curse [[people/YHVH|God]] and the king. Then carry him out, and stone him to death. ^10

The men of his city, even the elders and the nobles who lived in his city, did as [[people/Jezebel|Jezebel]] had sent to them, according as it was written in the letters which she had sent to them. ^11

They proclaimed a fast, and set [[people/Naboth|Naboth]] on high among the people. ^12

The two men, the base fellows, came in and sat before him: and the base fellows bore witness against him, even against [[people/Naboth|Naboth]], in the presence of the people, saying, Naboth did curse [[people/YHVH|God]] and the king.  Then they carried him forth out of the city, and stoned him to death with stones. ^13

Then they sent to [[people/Jezebel|Jezebel]], saying, [[people/Naboth|Naboth]] is stoned, and is dead. ^14

It happened, when [[people/Jezebel|Jezebel]] heard that [[people/Naboth|Naboth]] was stoned, and was dead, that Jezebel said to [[people/Ahab|Ahab]], Arise, take possession of the vineyard of Naboth the Jezreelite, which he refused to give you for money; for Naboth is not alive, but dead. ^15

It happened, when [[people/Ahab|Ahab]] heard that [[people/Naboth|Naboth]] was dead, that Ahab rose up to go down to the vineyard of Naboth the Jezreelite, to take possession of it. ^16

The word of Yahweh came to [[people/Elijah|Elijah]] the Tishbite, saying, ^17

Arise, go down to meet [[people/Ahab|Ahab]] king of Israel, who dwells in Samaria: behold, he is in the vineyard of [[people/Naboth|Naboth]], where he is gone down to take possession of it. ^18

You shall speak to him, saying, Thus says Yahweh, Have you killed and also taken possession?  You shall speak to him, saying, Thus says Yahweh, In the place where dogs licked the blood of [[people/Naboth|Naboth]] shall dogs lick your blood, even yours. ^19

[[people/Ahab|Ahab]] said to [[people/Elijah|Elijah]], Have you found me, my enemy? He answered, I have found you, because you have sold yourself to do that which is evil in the sight of Yahweh. ^20

Behold, I will bring evil on you, and will utterly sweep you away and will cut off from [[people/Ahab|Ahab]] everyone who urinates against a wall,{or, male} and him who is shut up and him who is left at large in Israel: ^21

and I will make your house like the house of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], and like the house of [[people/Baasha|Baasha]] the son of [[people/Ahijah_3|Ahijah]] for the provocation with which you have provoked me to anger, and have made Israel to sin. ^22

Of [[people/Jezebel|Jezebel]] also spoke Yahweh, saying, The dogs shall eat Jezebel by the rampart of Jezreel. ^23

Him who dies of [[people/Ahab|Ahab]] in the city the dogs shall eat; and him who dies in the field shall the birds of the sky eat. ^24

(But there was none like [[people/Ahab|Ahab]], who did sell himself to do that which was evil in the sight of Yahweh, whom [[people/Jezebel|Jezebel]] his wife stirred up. ^25

He did very abominably in following idols, according to all that the Amorites did, whom Yahweh cast out before the children of [[people/Jacob|Israel]].) ^26

It happened, when [[people/Ahab|Ahab]] heard those words, that he tore his clothes, and put sackcloth on his flesh, and fasted, and lay in sackcloth, and went softly. ^27

The word of Yahweh came to [[people/Elijah|Elijah]] the Tishbite, saying, ^28

See you how [[people/Ahab|Ahab]] humbles himself before me? because he humbles himself before me, I will not bring the evil in his days; but in his son's days will I bring the evil on his house. ^29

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