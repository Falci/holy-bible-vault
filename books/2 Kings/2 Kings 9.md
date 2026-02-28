---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 9
verses: 37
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
## Chapter 9
[[people/Elisha|Elisha]] the prophet called one of the sons of the prophets, and said to him, Gird up your waist, and take this vial of oil in your hand, and go to Ramoth Gilead. ^1

When you come there, look out there [[people/Jehu_2|Jehu]] the son of [[people/Jehoshaphat_4|Jehoshaphat]] the son of [[people/Nimshi|Nimshi]], and go in, and make him arise up from among his brothers, and carry him to an inner chamber. ^2

Then take the vial of oil, and pour it on his head, and say, Thus says Yahweh, I have anointed you king over Israel. Then open the door, and flee, and don't wait. ^3

So the young man, even the young man the prophet, went to Ramoth Gilead. ^4

When he came, behold, the captains of the army were sitting; and he said, I have an errand to you, captain.  [[people/Jehu_2|Jehu]] said, To which of us all?  He said, To you, O captain. ^5

He arose, and went into the house; and he poured the oil on his head, and said to him, Thus says Yahweh, the God of Israel, I have anointed you king over the people of Yahweh, even over Israel. ^6

You shall strike the house of [[people/Ahab|Ahab]] your master, that I may avenge the blood of my servants the prophets, and the blood of all the servants of Yahweh, at the hand of [[people/Jezebel|Jezebel]]. ^7

For the whole house of [[people/Ahab|Ahab]] shall perish; and I will cut off from Ahab everyone who urinates against a wall,{or, male} and him who is shut up and him who is left at large in Israel. ^8

I will make the house of [[people/Ahab|Ahab]] like the house of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], and like the house of [[people/Baasha|Baasha]] the son of [[people/Ahijah_3|Ahijah]]. ^9

The dogs shall eat [[people/Jezebel|Jezebel]] in the portion of Jezreel, and there shall be none to bury her.  He opened the door, and fled. ^10

Then [[people/Jehu_2|Jehu]] came forth to the servants of his lord: and one said to him, Is all well? why came this mad fellow to you? He said to them, You know the man and what his talk was. ^11

They said, It is false; tell us now.  He said, Thus and thus spoke he to me, saying, Thus says Yahweh, I have anointed you king over Israel. ^12

Then they hurried, and took every man his garment, and put it under him on the top of the stairs, and blew the trumpet, saying, [[people/Jehu_2|Jehu]] is king. ^13

So [[people/Jehu_2|Jehu]] the son of [[people/Jehoshaphat_4|Jehoshaphat]] the son of [[people/Nimshi|Nimshi]] conspired against [[people/Jehoram_2|Joram]].  (Now Joram was keeping Ramoth Gilead, he and all Israel, because of [[people/Hazael|Hazael]] king of Syria; ^14

but king Joram was returned to be healed in Jezreel of the wounds which the Syrians had given him, when he fought with [[people/Hazael|Hazael]] king of Syria.)  [[people/Jehu_2|Jehu]] said, If this be your mind, then let none escape and go forth out of the city, to go to tell it in Jezreel. ^15

So [[people/Jehu_2|Jehu]] rode in a chariot, and went to Jezreel; for [[people/Jehoram_2|Joram]] lay there. [[people/Ahaziah_2|Ahaziah]] king of Judah was come down to see Joram. ^16

Now the watchman was standing on the tower in Jezreel, and he spied the company of [[people/Jehu_2|Jehu]] as he came, and said, I see a company. [[people/Jehoram_2|Joram]] said, Take a horseman, and send to meet them, and let him say, Is it peace? ^17

So there went one on horseback to meet him, and said, Thus says the king, Is it peace?  [[people/Jehu_2|Jehu]] said, What have you to do with peace? turn you behind me.  The watchman told, saying, The messenger came to them, but he isn't coming back. ^18

Then he sent out a second on horseback, who came to them, and said, Thus says the king, Is it peace?  [[people/Jehu_2|Jehu]] answered, What have you to do with peace? turn you behind me. ^19

The watchman told, saying, He came even to them, and isn't coming back:  and the driving is like the driving of [[people/Jehu_2|Jehu]] the son of [[people/Nimshi|Nimshi]]; for he drives furiously. ^20

[[people/Jehoram_2|Joram]] said, Make ready.  They made ready his chariot. Joram king of Israel and [[people/Ahaziah_2|Ahaziah]] king of Judah went out, each in his chariot, and they went out to meet [[people/Jehu_2|Jehu]], and found him in the portion of [[people/Naboth|Naboth]] the Jezreelite. ^21

It happened, when Joram saw [[people/Jehu_2|Jehu]], that he said, Is it peace, Jehu?  He answered, What peace, so long as the prostitution of your mother [[people/Jezebel|Jezebel]] and her witchcraft abound? ^22

Joram turned his hands, and fled, and said to [[people/Ahaziah_2|Ahaziah]], There is treachery, Ahaziah. ^23

[[people/Jehu_2|Jehu]] drew his bow with his full strength, and struck Joram between his arms; and the arrow went out at his heart, and he sunk down in his chariot. ^24

Then said [Jehu] to [[people/Bidkar|Bidkar]] his captain, Take up, and cast him in the portion of the field of [[people/Naboth|Naboth]] the Jezreelite; for remember how that, when I and you rode together after [[people/Ahab|Ahab]] his father, Yahweh laid this burden on him: ^25

Surely I have seen yesterday the blood of [[people/Naboth|Naboth]], and the blood of his sons, says Yahweh; and I will requite you in this plat, says Yahweh.  Now therefore take and cast him into the plat [of ground], according to the word of Yahweh. ^26

But when [[people/Ahaziah_2|Ahaziah]] the king of Judah saw this, he fled by the way of the garden house.  [[people/Jehu_2|Jehu]] followed after him, and said, Smite him also in the chariot:  [and they struck him] at the ascent of Gur, which is by Ibleam.  He fled to Megiddo, and died there. ^27

His servants carried him in a chariot to Jerusalem, and buried him in his tomb with his fathers in the city of [[people/David|David]]. ^28

In the eleventh year of [[people/Jehoram_2|Joram]] the son of [[people/Ahab|Ahab]] began [[people/Ahaziah_2|Ahaziah]] to reign over Judah. ^29

When [[people/Jehu_2|Jehu]] was come to Jezreel, [[people/Jezebel|Jezebel]] heard of it; and she painted her eyes, and attired her head, and looked out at the window. ^30

As [[people/Jehu_2|Jehu]] entered in at the gate, she said, Is it peace, you [[people/Jehu_2|Zimri]], your master's murderer? ^31

He lifted up his face to the window, and said, Who is on my side? who?  There looked out to him two or three eunuchs. ^32

He said, Throw her down.  So they threw her down; and some of her blood was sprinkled on the wall, and on the horses: and he trod her under foot. ^33

When he was come in, he ate and drink; and he said, See now to this cursed woman, and bury her; for she is a king's daughter. ^34

They went to bury her; but they found no more of her than the skull, and the feet, and the palms of her hands. ^35

Therefore they came back, and told him.  He said, This is the word of Yahweh, which he spoke by his servant [[people/Elijah|Elijah]] the Tishbite, saying, In the portion of Jezreel shall the dogs eat the flesh of [[people/Jezebel|Jezebel]]; ^36

and the body of [[people/Jezebel|Jezebel]] shall be as dung on the face of the field in the portion of Jezreel, so that they shall not say, This is Jezebel. ^37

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