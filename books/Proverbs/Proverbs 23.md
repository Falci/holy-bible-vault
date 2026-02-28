---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 23
verses: 35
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
## Chapter 23
When you sit to eat with a ruler, consider diligently what is before you; ^1

put a knife to your throat, if you are a man given to appetite. ^2

Don't be desirous of his dainties, seeing they are deceitful food. ^3

Don't weary yourself to be rich.  In your wisdom, show restraint. ^4

Why do you set your eyes on that which is not?  For it certainly sprouts wings like an eagle and flies in the sky. ^5

Don't eat the food of him who has a stingy eye, and don't crave his delicacies: ^6

for as he thinks about the cost, so he is.  "Eat and drink!" he says to you, but his heart is not with you. ^7

The morsel which you have eaten you shall vomit up, and lose your good words. ^8

Don't speak in the ears of a fool, for he will despise the wisdom of your words. ^9

Don't move the ancient boundary stone.  Don't encroach on the fields of the fatherless: ^10

for their Defender is strong.  He will plead their case against you. ^11

Apply your heart to instruction, and your ears to the words of knowledge. ^12

Don't withhold correction from a child.  If you punish him with the rod, he will not die. ^13

Punish him with the rod, and save his soul from Sheol. ^14

My son, if your heart is wise, then my heart will be glad, even mine: ^15

yes, my heart will rejoice, when your lips speak what is right. ^16

Don't let your heart envy sinners; but rather fear Yahweh all the day long. ^17

Indeed surely there is a future hope, and your hope will not be cut off. ^18

Listen, my son, and be wise, and keep your heart on the right path! ^19

Don't be among ones drinking too much wine, or those who gorge themselves on meat: ^20

for the drunkard and the glutton shall become poor; and drowsiness clothes them in rags. ^21

Listen to your father who gave you life, and don't despise your mother when she is old. ^22

Buy the truth, and don't sell it.  Get wisdom, discipline, and understanding. ^23

The father of the righteous has great joy.  Whoever fathers a wise child delights in him. ^24

Let your father and your mother be glad!  Let her who bore you rejoice! ^25

My son, give me your heart; and let your eyes keep in my ways. ^26

For a prostitute is a deep pit; and a wayward wife is a narrow well. ^27

Yes, she lies in wait like a robber, and increases the unfaithful among men. ^28

Who has woe?  Who has sorrow?  Who has strife?  Who has complaints? Who has needless bruises?  Who has bloodshot eyes? ^29

Those who stay long at the wine; those who go to seek out mixed wine. ^30

Don't look at the wine when it is red, when it sparkles in the cup, when it goes down smoothly. ^31

In the end, it bites like a snake, and poisons like a viper. ^32

Your eyes will see strange things, and your mind will imagine confusing things. ^33

Yes, you will be as he who lies down in the midst of the sea, or as he who lies on top of the rigging: ^34

"They hit me, and I was not hurt!  They beat me, and I don't feel it!  When will I wake up?  I can do it again. I can find another." ^35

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