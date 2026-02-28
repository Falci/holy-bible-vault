---
type: chapter
book: Joshua 
book_id: 6 
chapter: 2
verses: 24
---
# Joshua 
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
## Chapter 2
[[people/Joshua|Joshua]] the son of [[people/Nun|Nun]] secretly sent two men out of Shittim as spies, saying, "Go, view the land, and Jericho." They went and came into the house of a prostitute whose name was [[people/Rahab|Rahab]], and slept there. ^1

The king of Jericho was told, "Behold, men of the children of [[people/Jacob|Israel]] came in here tonight to spy out the land." ^2

The king of Jericho sent to [[people/Rahab|Rahab]], saying, "Bring out the men who have come to you, who have entered into your house; for they have come to spy out all the land." ^3

The woman took the two men and hid them.  Then she said, "Yes, the men came to me, but I didn't know where they came from. ^4

It happened about the time of the shutting of the gate, when it was dark, that the men went out.  Where the men went, I don't know. Pursue them quickly; for you will overtake them." ^5

But she had brought them up to the roof, and hid them with the stalks of flax, which she had laid in order on the roof. ^6

The men pursued them the way to the Jordan to the fords: and as soon as those who pursued them had gone out, they shut the gate. ^7

Before they had laid down, she came up to them on the roof; ^8

and she said to the men, "I know that Yahweh has given you the land, and that the fear of you has fallen on us, and that all the inhabitants of the land melt away before you. ^9

For we have heard how Yahweh dried up the water of the Red Sea{or, Sea of Reeds} before you, when you came out of Egypt; and what you did to the two kings of the Amorites, who were beyond the Jordan, to [[people/Sihon|Sihon]] and to [[people/Og|Og]], whom you utterly destroyed. ^10

As soon as we had heard it, our hearts melted, neither did there remain any more spirit in any man, because of you: for Yahweh your [[people/YHVH|God]], he is God in heaven above, and on earth beneath. ^11

Now therefore, please swear to me by Yahweh, since I have dealt kindly with you, that you also will deal kindly with my father's house, and give me a true token; ^12

and that you will save alive my father, my mother, my brothers, and my sisters, and all that they have, and will deliver our lives from death." ^13

The men said to her, "Our life for yours, if you don't talk about this business of ours; and it shall be, when Yahweh gives us the land, that we will deal kindly and truly with you." ^14

Then she let them down by a cord through the window; for her house was on the side of the wall, and she lived on the wall. ^15

She said to them, "Go to the mountain, lest the pursuers find you; and hide yourselves there three days, until the pursuers have returned.  Afterward, you may go your way." ^16

The men said to her, "We will be guiltless of this your oath which you have made us to swear. ^17

Behold, when we come into the land, you shall bind this line of scarlet thread in the window which you did let us down by. You shall gather to yourself into the house your father, your mother, your brothers, and all your father's household. ^18

It shall be that whoever goes out of the doors of your house into the street, his blood will be on his head, and we will be guiltless. Whoever is with you in the house, his blood shall be on our head, if any hand is on him. ^19

But if you talk about this business of ours, then we shall be guiltless of your oath which you have made us to swear." ^20

She said, "According to your words, so be it."  She sent them away, and they departed.  She tied the scarlet line in the window. ^21

They went, and came to the mountain, and stayed there three days, until the pursuers had returned.  The pursuers sought them throughout all the way, but didn't find them. ^22

Then the two men returned, descended from the mountain, passed over, and came to [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]]; and they told him all that had happened to them. ^23

They said to [[people/Joshua|Joshua]], "Truly Yahweh has delivered into our hands all the land.  Moreover, all the inhabitants of the land melt away before us." ^24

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