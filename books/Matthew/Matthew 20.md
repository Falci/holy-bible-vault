---
type: chapter
book: Matthew 
book_id: 40 
chapter: 20
verses: 34
---
# Matthew 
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
## Chapter 20
"For the Kingdom of Heaven is like a man who was the master of a household, who went out early in the morning to hire laborers for his vineyard. ^1

When he had agreed with the laborers for a denarius{A denarius is a silver Roman coin worth 1/25th of a Roman aureus. This was a common wage for a day of farm labor.} a day, he sent them into his vineyard. ^2

He went out about the third hour,{Time was measured from sunrise to sunset, so the third hour would be about 9:00 AM.} and saw others standing idle in the marketplace. ^3

To them he said, 'You also go into the vineyard, and whatever is right I will give you.'  So they went their way. ^4

Again he went out about the sixth and the ninth hour,{noon and 3:00 P. M.} and did likewise. ^5

About the eleventh hour{5:00 PM} he went out, and found others standing idle.  He said to them, 'Why do you stand here all day idle?' ^6

"They said to him, 'Because no one has hired us.' "He said to them, 'You also go into the vineyard, and you will receive whatever is right.' ^7

When evening had come, the lord of the vineyard said to his manager, 'Call the laborers and pay them their wages, beginning from the last to the first.' ^8

"When those who were hired at about the eleventh hour came, they each received a denarius. ^9

When the first came, they supposed that they would receive more; and they likewise each received a denarius. ^10

When they received it, they murmured against the master of the household, ^11

saying, 'These last have spent one hour, and you have made them equal to us, who have borne the burden of the day and the scorching heat!' ^12

"But he answered one of them, 'Friend, I am doing you no wrong. Didn't you agree with me for a denarius? ^13

Take that which is yours, and go your way.  It is my desire to give to this last just as much as to you. ^14

Isn't it lawful for me to do what I want to with what I own? Or is your eye evil, because I am good?' ^15

So the last will be first, and the first last. For many are called, but few are chosen." ^16

As [[people/YHVH|Jesus]] was going up to Jerusalem, he took the twelve disciples aside, and on the way he said to them, ^17

"Behold, we are going up to Jerusalem, and the [[people/YHVH|Son of Man]] will be delivered to the chief priests and scribes, and they will condemn him to death, ^18

and will hand him over to the Gentiles to mock, to scourge, and to crucify; and the third day he will be raised up." ^19

Then the mother of the sons of [[people/Zebedee|Zebedee]] came to him with her sons, kneeling and asking a certain thing of him. ^20

He said to her, "What do you want?"  She said to him, "Command that these, my two sons, may sit, one on your right hand, and one on your left hand, in your Kingdom." ^21

But [[people/YHVH|Jesus]] answered, "You don't know what you are asking. Are you able to drink the cup that I am about to drink, and be baptized with the baptism that I am baptized with?" They said to him, "We are able." ^22

He said to them, "You will indeed drink my cup, and be baptized with the baptism that I am baptized with, but to sit on my right hand and on my left hand is not mine to give; but it is for whom it has been prepared by my [[people/YHVH_2|Father]]." ^23

When the ten heard it, they were indignant with the two brothers. ^24

But [[people/YHVH|Jesus]] summoned them, and said, "You know that the rulers of the nations lord it over them, and their great ones exercise authority over them. ^25

It shall not be so among you, but whoever desires to become great among you shall be{TR reads "let him be" instead of "shall be"} your servant. ^26

Whoever desires to be first among you shall be your bondservant, ^27

even as the [[people/YHVH|Son of Man]] came not to be served, but to serve, and to give his life as a ransom for many." ^28

As they went out from Jericho, a great multitude followed him. ^29

Behold, two blind men sitting by the road, when they heard that [[people/YHVH|Jesus]] was passing by, cried out, "[[people/YHVH|Lord]], have mercy on us, you son of David!" ^30

The multitude rebuked them, telling them that they should be quiet, but they cried out even more, "[[people/YHVH|Lord]], have mercy on us, you son of David!" ^31

[[people/YHVH|Jesus]] stood still, and called them, and asked, "What do you want me to do for you?" ^32

They told him, "[[people/YHVH|Lord]], that our eyes may be opened." ^33

[[people/YHVH|Jesus]], being moved with compassion, touched their eyes; and immediately their eyes received their sight, and they followed him. ^34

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