---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 18
verses: 34
---
# 2 Chronicles 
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
## Chapter 18
Now [[people/Jehoshaphat_3|Jehoshaphat]] had riches and honor in abundance; and he joined affinity with [[people/Ahab|Ahab]]. ^1

After certain years he went down to [[people/Ahab|Ahab]] to Samaria. Ahab killed sheep and oxen for him in abundance, and for the people who were with him, and moved him to go up [with him] to Ramoth Gilead. ^2

[[people/Ahab|Ahab]] king of Israel said to [[people/Jehoshaphat_3|Jehoshaphat]] king of Judah, Will you go with me to Ramoth Gilead?  He answered him, I am as you are, and my people as your people; and [we will be] with you in the war. ^3

[[people/Jehoshaphat_3|Jehoshaphat]] said to the king of Israel, Please inquire first for the word of Yahweh. ^4

Then the king of Israel gathered the prophets together, four hundred men, and said to them, Shall we go to Ramoth Gilead to battle, or shall I forbear?  They said, Go up; for [[people/YHVH|God]] will deliver it into the hand of the king. ^5

But [[people/Jehoshaphat_3|Jehoshaphat]] said, Isn't there here a prophet of Yahweh besides, that we may inquire of him? ^6

The king of Israel said to [[people/Jehoshaphat_3|Jehoshaphat]], There is yet one man by whom we may inquire of Yahweh:  but I hate him; for he never prophesies good concerning me, but always evil: the same is [[people/Micaiah|Micaiah]] the son of Imla.  Jehoshaphat said, Don't let the king say so. ^7

Then the king of Israel called an officer, and said, Get quickly [[people/Micaiah|Micaiah]] the son of Imla. ^8

Now the king of Israel and [[people/Jehoshaphat_3|Jehoshaphat]] the king of Judah sat each on his throne, arrayed in their robes, and they were sitting in an open place at the entrance of the gate of Samaria; and all the prophets were prophesying before them. ^9

[[people/Zedekiah|Zedekiah]] the son of [[people/Chenaanah|Chenaanah]] made him horns of iron, and said, Thus says Yahweh, With these shall you push the Syrians, until they be consumed. ^10

All the prophets prophesied so, saying, Go up to Ramoth Gilead, and prosper; for Yahweh will deliver it into the hand of the king. ^11

The messenger who went to call [[people/Micaiah|Micaiah]] spoke to him, saying, Behold, the words of the prophets [declare] good to the king with one mouth: let your word therefore, Please be like one of theirs, and speak you good. ^12

[[people/Micaiah|Micaiah]] said, As Yahweh lives, what my [[people/YHVH|God]] says, that will I speak. ^13

When he was come to the king, the king said to him, [[people/Micaiah|Micaiah]], shall we go to Ramoth Gilead to battle, or shall I forbear? He said, Go up, and prosper; and they shall be delivered into your hand. ^14

The king said to him, How many times shall I adjure you that you speak to me nothing but the truth in the name of Yahweh? ^15

He said, I saw all Israel scattered on the mountains, as sheep that have no shepherd:  and Yahweh said, These have no master; let them return every man to his house in peace. ^16

The king of Israel said to [[people/Jehoshaphat_3|Jehoshaphat]], Didn't I tell you that he would not prophesy good concerning me, but evil? ^17

[[[people/Micaiah|Micaiah]]] said, "Therefore hear you the word of Yahweh:  I saw Yahweh sitting on his throne, and all the army of heaven standing on his right hand and on his left. ^18

Yahweh said, 'Who shall entice [[people/Ahab|Ahab]] king of Israel, that he may go up and fall at Ramoth Gilead?'  One spoke saying after this manner, and another saying after that manner. ^19

There came forth a spirit, and stood before Yahweh, and said, 'I will entice him.'  Yahweh said to him, 'How?' ^20

He said, 'I will go forth, and will be a lying spirit in the mouth of all his prophets.'  He said, 'You shall entice him, and shall prevail also:  go forth, and do so.' ^21

Now therefore, behold, Yahweh has put a lying spirit in the mouth of these your prophets; and Yahweh has spoken evil concerning you." ^22

Then [[people/Zedekiah|Zedekiah]] the son of [[people/Chenaanah|Chenaanah]] came near, and struck [[people/Micaiah|Micaiah]] on the cheek, and said, Which way went the Spirit of Yahweh from me to speak to you? ^23

[[people/Micaiah|Micaiah]] said, Behold, you shall see on that day, when you shall go into an inner chamber to hide yourself. ^24

The king of Israel said, Take [[people/Micaiah|Micaiah]], and carry him back to [[people/Amon|Amon]] the governor of the city, and to [[people/Joash_2|Joash]] the king's son; ^25

and say, Thus says the king, Put this fellow in the prison, and feed him with bread of affliction and with water of affliction, until I return in peace. ^26

[[people/Micaiah|Micaiah]] said, If you return at all in peace, Yahweh has not spoken by me.  He said, Hear, you peoples, all of you. ^27

So the king of Israel and [[people/Jehoshaphat_3|Jehoshaphat]] the king of Judah went up to Ramoth Gilead. ^28

The king of Israel said to [[people/Jehoshaphat_3|Jehoshaphat]], I will disguise myself, and go into the battle; but put you on your robes. So the king of Israel disguised himself; and they went into the battle. ^29

Now the king of Syria had commanded the captains of his chariots, saying, Fight neither with small nor great, save only with the king of Israel. ^30

It happened, when the captains of the chariots saw [[people/Jehoshaphat_3|Jehoshaphat]], that they said, It is the king of Israel.  Therefore they turned about to fight against him:  but Jehoshaphat cried out, and Yahweh helped him; and [[people/YHVH|God]] moved them [to depart] from him. ^31

It happened, when the captains of the chariots saw that it was not the king of Israel, that they turned back from pursuing him. ^32

A certain man drew his bow at a venture, and struck the king of Israel between the joints of the armor. Therefore he said to the driver of the chariot, Turn your hand, and carry me out of the army; for I am sore wounded. ^33

The battle increased that day:  however the king of Israel stayed himself up in his chariot against the Syrians until the even; and about the time of the going down of the sun he died. ^34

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