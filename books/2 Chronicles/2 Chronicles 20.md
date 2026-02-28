---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 20
verses: 37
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
## Chapter 20
It happened after this, that the children of [[people/Moab|Moab]], and the children of [[people/Ben-ammi|Ammon]], and with them some of the Ammonites, came against [[people/Jehoshaphat_3|Jehoshaphat]] to battle. ^1

Then there came some who told [[people/Jehoshaphat_3|Jehoshaphat]], saying, There comes a great multitude against you from beyond the sea from Syria; and behold, they are in Hazazon Tamar (the same is En Gedi). ^2

[[people/Jehoshaphat_3|Jehoshaphat]] feared, and set himself to seek to Yahweh; and he proclaimed a fast throughout all Judah. ^3

Judah gathered themselves together, to seek [help] of Yahweh: even out of all the cities of Judah they came to seek Yahweh. ^4

[[people/Jehoshaphat_3|Jehoshaphat]] stood in the assembly of Judah and Jerusalem, in the house of Yahweh, before the new court; ^5

and he said, Yahweh, the [[people/YHVH|God]] of our fathers, aren't you God in heaven? and aren't you ruler over all the kingdoms of the nations? and in your hand is power and might, so that none is able to withstand you. ^6

Did not you, our [[people/YHVH|God]], drive out the inhabitants of this land before your people Israel, and give it to the seed of [[people/Abram|Abraham]] your friend forever? ^7

They lived therein, and have built you a sanctuary therein for your name, saying, ^8

If evil come on us, the sword, judgment, or pestilence, or famine, we will stand before this house, and before you, (for your name is in this house), and cry to you in our affliction, and you will hear and save. ^9

Now, behold, the children of [[people/Ben-ammi|Ammon]] and [[people/Moab|Moab]] and Mount Seir, whom you would not let Israel invade, when they came out of the land of Egypt, but they turned aside from them, and didn't destroy them; ^10

behold, how they reward us, to come to cast us out of your possession, which you have given us to inherit. ^11

Our [[people/YHVH|God]], will you not judge them? for we have no might against this great company that comes against us; neither know we what to do: but our eyes are on you. ^12

All Judah stood before Yahweh, with their little ones, their wives, and their children. ^13

Then on [[people/Jahaziel_3|Jahaziel]] the son of [[people/Zechariah_10|Zechariah]], the son of [[people/Benaiah_5|Benaiah]], the son of [[people/Jeiel_5|Jeiel]], the son of [[people/Mattaniah_2|Mattaniah]], the Levite, of the sons of Asaph, came the Spirit of Yahweh in the midst of the assembly; ^14

and he said, Listen you, all Judah, and you inhabitants of Jerusalem, and you king Jehoshaphat:  Thus says Yahweh to you, Don't be afraid you, neither be dismayed by reason of this great multitude; for the battle is not yours, but [[people/YHVH|God]]'s. ^15

Tomorrow go you down against them:  behold, they come up by the ascent of Ziz; and you shall find them at the end of the valley, before the wilderness of Jeruel. ^16

You shall not need to fight in this [battle]: set yourselves, stand you still, and see the salvation of Yahweh with you, O Judah and Jerusalem; don't be afraid, nor be dismayed: tomorrow go out against them:  for Yahweh is with you. ^17

[[people/Jehoshaphat_3|Jehoshaphat]] bowed his head with his face to the ground; and all Judah and the inhabitants of Jerusalem fell down before Yahweh, worshipping Yahweh. ^18

The Levites, of the children of the Kohathites and of the children of the Korahites, stood up to praise Yahweh, the God of Israel, with an exceeding loud voice. ^19

They rose early in the morning, and went forth into the wilderness of Tekoa:  and as they went forth, [[people/Jehoshaphat_3|Jehoshaphat]] stood and said, Hear me, Judah, and you inhabitants of Jerusalem: believe in Yahweh your God, so shall you be established; believe his prophets, so shall you prosper. ^20

When he had taken counsel with the people, he appointed those who should sing to Yahweh, and give praise in holy array, as they went out before the army, and say, Give thanks to Yahweh; for his loving kindness endures forever. ^21

When they began to sing and to praise, Yahweh set ambushers against the children of [[people/Ben-ammi|Ammon]], [[people/Moab|Moab]], and Mount Seir, who had come against Judah; and they were struck. ^22

For the children of [[people/Ben-ammi|Ammon]] and [[people/Moab|Moab]] stood up against the inhabitants of Mount Seir, utterly to kill and destroy them: and when they had made an end of the inhabitants of Seir, everyone helped to destroy another. ^23

When Judah came to the place overlooking the wilderness, they looked at the multitude; and behold, they were dead bodies fallen to the earth, and there were none who escaped. ^24

When [[people/Jehoshaphat_3|Jehoshaphat]] and his people came to take the spoil of them, they found among them in abundance both riches and dead bodies, and precious jewels, which they stripped off for themselves, more than they could carry away:  and they were three days in taking the spoil, it was so much. ^25

On the fourth day they assembled themselves in the valley of Beracah; for there they blessed Yahweh:  therefore the name of that place was called The valley of Beracah to this day. ^26

Then they returned, every man of Judah and Jerusalem, and [[people/Jehoshaphat_3|Jehoshaphat]] in the forefront of them, to go again to Jerusalem with joy; for Yahweh had made them to rejoice over their enemies. ^27

They came to Jerusalem with stringed instruments and harps and trumpets to the house of Yahweh. ^28

The fear of [[people/YHVH|God]] was on all the kingdoms of the countries, when they heard that Yahweh fought against the enemies of Israel. ^29

So the realm of [[people/Jehoshaphat_3|Jehoshaphat]] was quiet; for his [[people/YHVH|God]] gave him rest round about. ^30

[[people/Jehoshaphat_3|Jehoshaphat]] reigned over Judah:  he was thirty-five years old when he began to reign; and he reigned twenty-five years in Jerusalem: and his mother's name was [[people/Azubah|Azubah]] the daughter of [[people/Shilhi|Shilhi]]. ^31

He walked in the way of [[people/Asa|Asa]] his father, and didn't turn aside from it, doing that which was right in the eyes of Yahweh. ^32

However the high places were not taken away; neither as yet had the people set their hearts to the God of their fathers. ^33

Now the rest of the acts of [[people/Jehoshaphat_3|Jehoshaphat]], first and last, behold, they are written in the history of [[people/Jehu|Jehu]] the son of [[people/Hanani|Hanani]], which is inserted in the book of the kings of Israel. ^34

After this did [[people/Jehoshaphat_3|Jehoshaphat]] king of Judah join himself with [[people/Ahaziah|Ahaziah]] king of Israel; the same did very wickedly: ^35

and he joined himself with him to make ships to go to Tarshish; and they made the ships in Ezion Geber. ^36

Then [[people/Eliezer_6|Eliezer]] the son of [[people/Dodavahu|Dodavahu]] of Mareshah prophesied against [[people/Jehoshaphat_3|Jehoshaphat]], saying, Because you have joined yourself with [[people/Ahaziah|Ahaziah]], Yahweh has destroyed your works. The ships were broken, so that they were not able to go to Tarshish. ^37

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