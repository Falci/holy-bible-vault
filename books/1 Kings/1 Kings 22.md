---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 22
verses: 53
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
## Chapter 22
They continued three years without war between Syria and Israel. ^1

It happened in the third year, that [[people/Jehoshaphat_3|Jehoshaphat]] the king of Judah came down to the king of Israel. ^2

The king of Israel said to his servants, "You know that Ramoth Gilead is ours, and we are still, and don't take it out of the hand of the king of Syria?" ^3

He said to [[people/Jehoshaphat_3|Jehoshaphat]], Will you go with me to battle to Ramoth Gilead?  Jehoshaphat said to the king of Israel, I am as you are, my people as your people, my horses as your horses. ^4

[[people/Jehoshaphat_3|Jehoshaphat]] said to the king of Israel, Please inquire first for the word of Yahweh. ^5

Then the king of Israel gathered the prophets together, about four hundred men, and said to them, Shall I go against Ramoth Gilead to battle, or shall I forbear? They said, Go up; for the [[people/YHVH|Lord]] will deliver it into the hand of the king. ^6

But [[people/Jehoshaphat_3|Jehoshaphat]] said, Isn't there here a prophet of Yahweh besides, that we may inquire of him? ^7

The king of Israel said to [[people/Jehoshaphat_3|Jehoshaphat]], there is yet one man by whom we may inquire of Yahweh, [[people/Micaiah|Micaiah]] the son of [[people/Imlah|Imlah]]: but I hate him; for he does not prophesy good concerning me, but evil.  Jehoshaphat said, "Don't let the king say so." ^8

Then the king of Israel called an officer, and said, Get quickly [[people/Micaiah|Micaiah]] the son of [[people/Imlah|Imlah]]. ^9

Now the king of Israel and [[people/Jehoshaphat_3|Jehoshaphat]] the king of Judah were sitting each on his throne, arrayed in their robes, in an open place at the entrance of the gate of Samaria; and all the prophets were prophesying before them. ^10

[[people/Zedekiah|Zedekiah]] the son of [[people/Chenaanah|Chenaanah]] made him horns of iron, and said, Thus says Yahweh, With these shall you push the Syrians, until they be consumed. ^11

All the prophets prophesied so, saying, Go up to Ramoth Gilead, and prosper; for Yahweh will deliver it into the hand of the king. ^12

The messenger who went to call [[people/Micaiah|Micaiah]] spoke to him, saying, See now, the words of the prophets [declare] good to the king with one mouth: please let your word be like the word of one of them, and speak you good. ^13

Micaiah said, As Yahweh lives, what Yahweh says to me, that will I speak. ^14

When he was come to the king, the king said to him, [[people/Micaiah|Micaiah]], shall we go to Ramoth Gilead to battle, or shall we forbear? He answered him, Go up and prosper; and Yahweh will deliver it into the hand of the king. ^15

The king said to him, How many times shall I adjure you that you speak to me nothing but the truth in the name of Yahweh? ^16

He said, I saw all Israel scattered on the mountains, as sheep that have no shepherd:  and Yahweh said, These have no master; let them return every man to his house in peace. ^17

The king of Israel said to [[people/Jehoshaphat_3|Jehoshaphat]], Didn't I tell you that he would not prophesy good concerning me, but evil? ^18

[[[people/Micaiah|Micaiah]]] said, "Therefore hear the word of Yahweh:  I saw Yahweh sitting on his throne, and all the army of heaven standing by him on his right hand and on his left. ^19

Yahweh said, 'Who shall entice [[people/Ahab|Ahab]], that he may go up and fall at Ramoth Gilead?'  One said on this manner; and another said on that manner. ^20

There came forth a spirit, and stood before Yahweh, and said, 'I will entice him.' ^21

Yahweh said to him, 'How?'  He said, 'I will go forth, and will be a lying spirit in the mouth of all his prophets.' He said, 'You shall entice him, and shall prevail also: go forth, and do so.' ^22

Now therefore, behold, Yahweh has put a lying spirit in the mouth of all these your prophets; and Yahweh has spoken evil concerning you." ^23

Then [[people/Zedekiah|Zedekiah]] the son of [[people/Chenaanah|Chenaanah]] came near, and struck [[people/Micaiah|Micaiah]] on the cheek, and said, Which way went the Spirit of Yahweh from me to speak to you? ^24

Micaiah said, Behold, you shall see on that day, when you shall go into an inner chamber to hide yourself. ^25

The king of Israel said, Take [[people/Micaiah|Micaiah]], and carry him back to [[people/Amon|Amon]] the governor of the city, and to [[people/Joash_2|Joash]] the king's son; ^26

and say, Thus says the king, Put this fellow in the prison, and feed him with bread of affliction and with water of affliction, until I come in peace. ^27

[[people/Micaiah|Micaiah]] said, If you return at all in peace, Yahweh has not spoken by me.  He said, Hear, you peoples, all of you. ^28

So the king of Israel and [[people/Jehoshaphat_3|Jehoshaphat]] the king of Judah went up to Ramoth Gilead. ^29

The king of Israel said to [[people/Jehoshaphat_3|Jehoshaphat]], I will disguise myself, and go into the battle; but put you on your robes. The king of Israel disguised himself, and went into the battle. ^30

Now the king of Syria had commanded the thirty-two captains of his chariots, saying, Fight neither with small nor great, save only with the king of Israel. ^31

It happened, when the captains of the chariots saw [[people/Jehoshaphat_3|Jehoshaphat]], that they said, Surely it is the king of Israel; and they turned aside to fight against him:  and Jehoshaphat cried out. ^32

It happened, when the captains of the chariots saw that it was not the king of Israel, that they turned back from pursuing him. ^33

A certain man drew his bow at a venture, and struck the king of Israel between the joints of the armor: therefore he said to the driver of his chariot, Turn your hand, and carry me out of the army; for I am severely wounded. ^34

The battle increased that day:  and the king was stayed up in his chariot against the Syrians, and died at even; and the blood ran out of the wound into the bottom of the chariot. ^35

There went a cry throughout the army about the going down of the sun, saying, Every man to his city, and every man to his country. ^36

So the king died, and was brought to Samaria; and they buried the king in Samaria. ^37

They washed the chariot by the pool of Samaria; and the dogs licked up his blood (now the prostitutes washed themselves [there]); according to the word of Yahweh which he spoke. ^38

Now the rest of the acts of [[people/Ahab|Ahab]], and all that he did, and the ivory house which he built, and all the cities that he built, aren't they written in the book of the chronicles of the kings of Israel? ^39

So [[people/Ahab|Ahab]] slept with his fathers; and [[people/Ahaziah|Ahaziah]] his son reigned in his place. ^40

[[people/Jehoshaphat_3|Jehoshaphat]] the son of [[people/Asa|Asa]] began to reign over Judah in the fourth year of [[people/Ahab|Ahab]] king of Israel. ^41

[[people/Jehoshaphat_3|Jehoshaphat]] was thirty-five years old when he began to reign; and he reigned twenty-five years in Jerusalem. His mother's name was [[people/Azubah|Azubah]] the daughter of [[people/Shilhi|Shilhi]]. ^42

He walked in all the way of [[people/Asa|Asa]] his father; He didn't turn aside from it, doing that which was right in the eyes of Yahweh: however the high places were not taken away; the people still sacrificed and burnt incense in the high places. ^43

[[people/Jehoshaphat_3|Jehoshaphat]] made peace with the king of Israel. ^44

Now the rest of the acts of [[people/Jehoshaphat_3|Jehoshaphat]], and his might that he shown, and how he warred, aren't they written in the book of the chronicles of the kings of Judah? ^45

The remnant of the sodomites, that remained in the days of his father [[people/Asa|Asa]], he put away out of the land. ^46

There was no king in Edom:  a deputy was king. ^47

[[people/Jehoshaphat_3|Jehoshaphat]] made ships of Tarshish to go to Ophir for gold: but they didn't go; for the ships were broken at Ezion Geber. ^48

Then said [[people/Ahaziah|Ahaziah]] the son of [[people/Ahab|Ahab]] to [[people/Jehoshaphat_3|Jehoshaphat]], Let my servants go with your servants in the ships.  But Jehoshaphat would not. ^49

[[people/Jehoshaphat_3|Jehoshaphat]] slept with his fathers, and was buried with his fathers in the city of [[people/David|David]] his father; [[people/Jehoram|Jehoram]] his son reigned in his place. ^50

[[people/Ahaziah|Ahaziah]] the son of [[people/Ahab|Ahab]] began to reign over Israel in Samaria in the seventeenth year of [[people/Jehoshaphat_3|Jehoshaphat]] king of Judah, and he reigned two years over Israel. ^51

He did that which was evil in the sight of Yahweh, and walked in the way of his father, and in the way of his mother, and in the way of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], in which he made Israel to sin. ^52

He served Baal, and worshiped him, and provoked to anger Yahweh, the God of Israel, according to all that his father had done. ^53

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