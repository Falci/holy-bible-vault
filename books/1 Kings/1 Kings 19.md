---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 19
verses: 21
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
## Chapter 19
[[people/Ahab|Ahab]] told [[people/Jezebel|Jezebel]] all that [[people/Elijah|Elijah]] had done, and how he had killed all the prophets with the sword. ^1

Then [[people/Jezebel|Jezebel]] send a messenger to [[people/Elijah|Elijah]], saying, So let the gods do to me, and more also, if I don't make your life as the life of one of them by tomorrow about this time. ^2

When he saw that, he arose, and went for his life, and came to Beersheba, which belongs to Judah, and left his servant there. ^3

But he himself went a day's journey into the wilderness, and came and sat down under a juniper tree:  and he requested for himself that he might die, and said, It is enough; now, O Yahweh, take away my life; for I am not better than my fathers. ^4

He lay down and slept under a juniper tree; and behold, an angel touched him, and said to him, Arise and eat. ^5

He looked, and behold, there was at his head a cake baked on the coals, and a jar of water.  He ate and drink, and laid him down again. ^6

The angel of Yahweh came again the second time, and touched him, and said, Arise and eat, because the journey is too great for you. ^7

He arose, and ate and drink, and went in the strength of that food forty days and forty nights to Horeb the Mount of [[people/YHVH|God]]. ^8

He came there to a cave, and lodged there; and behold, the word of Yahweh came to him, and he said to him, What are you doing here, [[people/Elijah|Elijah]]? ^9

He said, I have been very jealous for Yahweh, the God of Armies; for the children of [[people/Jacob|Israel]] have forsaken your covenant, thrown down your altars, and slain your prophets with the sword: and I, even I only, am left; and they seek my life, to take it away. ^10

He said, Go forth, and stand on the mountain before Yahweh. Behold, Yahweh passed by, and a great and strong wind tore the mountains, and broke in pieces the rocks before Yahweh; but Yahweh was not in the wind:  and after the wind an earthquake; but Yahweh was not in the earthquake: ^11

and after the earthquake a fire; but Yahweh was not in the fire: and after the fire a still small voice. ^12

It was so, when [[people/Elijah|Elijah]] heard it, that he wrapped his face in his mantle, and went out, and stood in the entrance of the cave.  Behold, there came a voice to him, and said, What are you doing here, Elijah? ^13

He said, I have been very jealous for Yahweh, the God of Armies; for the children of [[people/Jacob|Israel]] have forsaken your covenant, thrown down your altars, and slain your prophets with the sword; and I, even I only, am left; and they seek my life, to take it away. ^14

Yahweh said to him, Go, return on your way to the wilderness of Damascus:  and when you come, you shall anoint [[people/Hazael|Hazael]] to be king over Syria; ^15

and [[people/Jehu_2|Jehu]] the son of [[people/Nimshi|Nimshi]] shall you anoint to be king over Israel; and [[people/Elisha|Elisha]] the son of [[people/Shaphat_2|Shaphat]] of Abel Meholah shall you anoint to be prophet in your room. ^16

It shall happen, that he who escapes from the sword of [[people/Hazael|Hazael]] shall [[people/Jehu_2|Jehu]] kill; and he who escapes from the sword of Jehu shall [[people/Elisha|Elisha]] kill. ^17

Yet will I leave [me] seven thousand in Israel, all the knees which have not bowed to Baal, and every mouth which has not kissed him. ^18

So he departed there, and found [[people/Elisha|Elisha]] the son of [[people/Shaphat_2|Shaphat]], who was plowing, with twelve yoke [of oxen] before him, and he with the twelfth:  and [[people/Elijah|Elijah]] passed over to him, and cast his mantle on him. ^19

He left the oxen, and ran after [[people/Elijah|Elijah]], and said, Let me, I pray you, kiss my father and my mother, and then I will follow you. He said to him, Go back again; for what have I done to you? ^20

He returned from following him, and took the yoke of oxen, and killed them, and boiled their flesh with the instruments of the oxen, and gave to the people, and they ate. Then he arose, and went after [[people/Elijah|Elijah]], and ministered to him. ^21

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