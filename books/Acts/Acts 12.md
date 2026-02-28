---
type: chapter
book: Acts 
book_id: 44 
chapter: 12
verses: 25
---
# Acts 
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
## Chapter 12
Now about that time, [[people/Herod_3|Herod]] the king stretched out his hands to oppress some of the assembly. ^1

He killed [[people/James|James]], the brother of [[people/John_2|John]], with the sword. ^2

When he saw that it pleased the Jews, he proceeded to seize [[people/Simon|Peter]] also.  This was during the days of unleavened bread. ^3

When he had arrested him, he put him in prison, and delivered him to four squads of four soldiers each to guard him, intending to bring him out to the people after the Passover. ^4

[[people/Simon|Peter]] therefore was kept in the prison, but constant prayer was made by the assembly to [[people/YHVH|God]] for him. ^5

The same night when [[people/Herod_3|Herod]] was about to bring him out, [[people/Simon|Peter]] was sleeping between two soldiers, bound with two chains. Guards in front of the door kept the prison. ^6

And behold, an angel of the [[people/YHVH|Lord]] stood by him, and a light shone in the cell.  He struck [[people/Simon|Peter]] on the side, and woke him up, saying, "Stand up quickly!"  His chains fell off from his hands. ^7

The angel said to him, "Get dressed and put on your sandals." He did so.  He said to him, "Put on your cloak, and follow me." ^8

And he went out and followed him.  He didn't know that what was being done by the angel was real, but thought he saw a vision. ^9

When they were past the first and the second guard, they came to the iron gate that leads into the city, which opened to them by itself.  They went out, and went down one street, and immediately the angel departed from him. ^10

When [[people/Simon|Peter]] had come to himself, he said, "Now I truly know that the [[people/YHVH|Lord]] has sent out his angel and delivered me out of the hand of [[people/Herod_3|Herod]], and from everything the Jewish people were expecting." ^11

Thinking about that, he came to the house of [[people/Mary_5|Mary]], the mother of [[people/John_5|John]] whose surname was [[people/John_5|Mark]], where many were gathered together and were praying. ^12

When Peter knocked at the door of the gate, a maid named [[people/Rhoda|Rhoda]] came to answer. ^13

When she recognized [[people/Simon|Peter]]'s voice, she didn't open the gate for joy, but ran in, and reported that Peter was standing in front of the gate. ^14

They said to her, "You are crazy!"  But she insisted that it was so. They said, "It is his angel." ^15

But [[people/Simon|Peter]] continued knocking.  When they had opened, they saw him, and were amazed. ^16

But he, beckoning to them with his hand to be silent, declared to them how the [[people/YHVH|Lord]] had brought him out of the prison. He said, "Tell these things to [[people/James|James]], and to the brothers." Then he departed, and went to another place. ^17

Now as soon as it was day, there was no small stir among the soldiers about what had become of [[people/Simon|Peter]]. ^18

When [[people/Herod_3|Herod]] had sought for him, and didn't find him, he examined the guards, and commanded that they should be put to death. He went down from Judea to Caesarea, and stayed there. ^19

Now Herod was very angry with the people of Tyre and Sidon. They came with one accord to him, and, having made [[people/Blastus|Blastus]], the king's personal aide, their friend, they asked for peace, because their country depended on the king's country for food. ^20

On an appointed day, [[people/Herod_3|Herod]] dressed himself in royal clothing, sat on the throne, and gave a speech to them. ^21

The people shouted, "The voice of a god, and not of a man!" ^22

Immediately an angel of the [[people/YHVH|Lord]] struck him, because he didn't give [[people/YHVH|God]] the glory, and he was eaten by worms and died. ^23

But the word of God grew and multiplied. ^24

[[people/Joseph_12|Barnabas]] and [[people/Saul_2|Saul]] returned to{TR reads "from" instead of "to"} Jerusalem, when they had fulfilled their service, also taking with them [[people/John_5|John]] whose surname was [[people/John_5|Mark]]. ^25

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