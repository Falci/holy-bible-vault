---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 3
verses: 27
---
# 2 Kings 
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
## Chapter 3
Now [[people/Jehoram_2|Jehoram]] the son of [[people/Ahab|Ahab]] began to reign over Israel in Samaria in the eighteenth year of [[people/Jehoshaphat_3|Jehoshaphat]] king of Judah, and reigned twelve years. ^1

He did that which was evil in the sight of Yahweh, but not like his father, and like his mother; for he put away the pillar of Baal that his father had made. ^2

Nevertheless he cleaved to the sins of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], with which he made Israel to sin; he didn't depart from it. ^3

Now [[people/Mesha|Mesha]] king of Moab was a sheep breeder; and he rendered to the king of Israel the wool of one hundred thousand lambs, and of one hundred thousand rams. ^4

But it happened, when [[people/Ahab|Ahab]] was dead, that the king of Moab rebelled against the king of Israel. ^5

[[people/Jehoram_2|King Jehoram]] went out of Samaria at that time, and mustered all Israel. ^6

He went and sent to [[people/Jehoshaphat_3|Jehoshaphat]] the king of Judah, saying, The king of Moab has rebelled against me:  will you go with me against Moab to battle?  He said, I will go up: I am as you are, my people as your people, my horses as your horses. ^7

He said, Which way shall we go up?  He answered, The way of the wilderness of Edom. ^8

So the king of Israel went, and the king of Judah, and the king of Edom; and they made a circuit of seven days' journey: and there was no water for the army, nor for the animals that followed them. ^9

The king of Israel said, Alas! for Yahweh has called these three kings together to deliver them into the hand of Moab. ^10

But [[people/Jehoshaphat_3|Jehoshaphat]] said, Isn't there here a prophet of Yahweh, that we may inquire of Yahweh by him?  One of the king of Israel's servants answered, [[people/Elisha|Elisha]] the son of [[people/Shaphat_2|Shaphat]] is here, who poured water on the hands of [[people/Elijah|Elijah]]. ^11

[[people/Jehoshaphat_3|Jehoshaphat]] said, The word of Yahweh is with him. So the king of Israel and Jehoshaphat and the king of Edom went down to him. ^12

[[people/Elisha|Elisha]] said to the king of Israel, What have I to do with you? get you to the prophets of your father, and to the prophets of your mother.  The king of Israel said to him, No; for Yahweh has called these three kings together to deliver them into the hand of Moab. ^13

[[people/Elisha|Elisha]] said, As Yahweh of Armies lives, before whom I stand, surely, were it not that I regard the presence of [[people/Jehoshaphat_3|Jehoshaphat]] the king of Judah, I would not look toward you, nor see you. ^14

But now bring me a minstrel.  It happened, when the minstrel played, that the hand of Yahweh came on him. ^15

He said, Thus says Yahweh, Make this valley full of trenches. ^16

For thus says Yahweh, You shall not see wind, neither shall you see rain; yet that valley shall be filled with water, and you shall drink, both you and your livestock and your animals. ^17

This is but a light thing in the sight of Yahweh: he will also deliver the Moabites into your hand. ^18

You shall strike every fortified city, and every choice city, and shall fell every good tree, and stop all springs of water, and mar every good piece of land with stones. ^19

It happened in the morning, about the time of offering the offering, that behold, there came water by the way of Edom, and the country was filled with water. ^20

Now when all the Moabites heard that the kings had come up to fight against them, they gathered themselves together, all who were able to put on armor, and upward, and stood on the border. ^21

They rose up early in the morning, and the sun shone on the water, and the Moabites saw the water over against them as red as blood: ^22

and they said, This is blood; the kings are surely destroyed, and they have struck each man his fellow:  now therefore, Moab, to the spoil. ^23

When they came to the camp of Israel, the Israelites rose up and struck the Moabites, so that they fled before them; and they went forward into the land smiting the Moabites. ^24

They beat down the cities; and on every good piece of land they cast every man his stone, and filled it; and they stopped all the springs of water, and felled all the good trees, until in Kir Hareseth [only] they left the stones of it; however the men armed with slings went about it, and struck it. ^25

When the king of Moab saw that the battle was too severe for him, he took with him seven hundred men who drew sword, to break through to the king of Edom; but they could not. ^26

Then he took his eldest son who would have reigned in his place, and offered him for a burnt offering on the wall. There was great wrath against Israel:  and they departed from him, and returned to their own land. ^27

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