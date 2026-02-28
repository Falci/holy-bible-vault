---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 25
verses: 28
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
## Chapter 25
[[people/Amaziah|Amaziah]] was twenty-five years old when he began to reign; and he reigned twenty-nine years in Jerusalem: and his mother's name was [[people/Jehoaddin|Jehoaddan]], of Jerusalem. ^1

He did that which was right in the eyes of Yahweh, but not with a perfect heart. ^2

Now it happened, when the kingdom was established to him, that he killed his servants who had killed the king his father. ^3

But he didn't put their children to death, but did according to that which is written in the law in the book of [[people/Moses|Moses]], as Yahweh commanded, saying, The fathers shall not die for the children, neither shall the children die for the fathers; but every man shall die for his own sin. ^4

Moreover [[people/Amaziah|Amaziah]] gathered Judah together, and ordered them according to their fathers' houses, under captains of thousands and captains of hundreds, even all Judah and Benjamin: and he numbered them from twenty years old and upward, and found them three hundred thousand chosen men, able to go forth to war, who could handle spear and shield. ^5

He hired also one hundred thousand mighty men of valor out of Israel for one hundred talents of silver. ^6

But there came a man of [[people/YHVH|God]] to him, saying, O king, don't let the army of Israel go with you; for Yahweh is not with Israel, [to wit], with all the children of [[people/Ephraim|Ephraim]]. ^7

But if you will go, do [valiantly], be strong for the battle: [[people/YHVH|God]] will cast you down before the enemy; for God has power to help, and to cast down. ^8

[[people/Amaziah|Amaziah]] said to the man of [[people/YHVH|God]], But what shall we do for the hundred talents which I have given to the army of Israel?  The man of God answered, Yahweh is able to give you much more than this. ^9

Then [[people/Amaziah|Amaziah]] separated them, [to wit], the army that had come to him out of Ephraim, to go home again: therefore their anger was greatly kindled against Judah, and they returned home in fierce anger. ^10

[[people/Amaziah|Amaziah]] took courage, and led forth his people, and went to the Valley of Salt, and struck of the children of Seir ten thousand. ^11

[other] ten thousand did the children of Judah carry away alive, and brought them to the top of the rock, and cast them down from the top of the rock, so that they all were broken in pieces. ^12

But the men of the army whom [[people/Amaziah|Amaziah]] sent back, that they should not go with him to battle, fell on the cities of Judah, from Samaria even to Beth Horon, and struck of them three thousand, and took much spoil. ^13

Now it happened, after that [[people/Amaziah|Amaziah]] was come from the slaughter of the Edomites, that he brought the gods of the children of Seir, and set them up to be his gods, and bowed down himself before them, and burned incense to them. ^14

Therefore the anger of Yahweh was kindled against [[people/Amaziah|Amaziah]], and he sent to him a prophet, who said to him, Why have you sought after the gods of the people, which have not delivered their own people out of your hand? ^15

It happened, as he talked with him, that [the king] said to him, Have we made you of the king's counsel?  Stop!  Why should you be struck down?  Then the prophet stopped, and said, I know that [[people/YHVH|God]] has determined to destroy you, because you have done this, and have not listened to my counsel. ^16

Then [[people/Amaziah|Amaziah]] king of Judah took advice, and sent to [[people/Joash_4|Joash]], the son of [[people/Jehoahaz|Jehoahaz]] the son of [[people/Jehu_2|Jehu]], king of Israel, saying, Come, let us look one another in the face. ^17

[[people/Joash_4|Joash]] king of Israel sent to [[people/Amaziah|Amaziah]] king of Judah, saying, The thistle that was in Lebanon sent to the cedar that was in Lebanon, saying, Give your daughter to my son as wife: and there passed by a wild animal that was in Lebanon, and trod down the thistle. ^18

You say, Behold, you have struck Edom; and your heart lifts you up to boast:  abide now at home; why should you meddle to [your] hurt, that you should fall, even you, and Judah with you? ^19

But [[people/Amaziah|Amaziah]] would not hear; for it was of [[people/YHVH|God]], that he might deliver them into the hand [of their enemies], because they had sought after the gods of Edom. ^20

So [[people/Joash_4|Joash]] king of Israel went up; and he and [[people/Amaziah|Amaziah]] king of Judah looked one another in the face at Beth Shemesh, which belongs to Judah. ^21

Judah was put to the worse before Israel; and they fled every man to his tent. ^22

[[people/Joash_3|Joash]] king of Israel took [[people/Amaziah|Amaziah]] king of Judah, the son of [[people/Joash_4|Joash]] the son of [[people/Ahaziah_2|Jehoahaz]], at Beth Shemesh, and brought him to Jerusalem, and broke down the wall of Jerusalem from the gate of Ephraim to the corner gate, four hundred cubits. ^23

[He took] all the gold and silver, and all the vessels that were found in the house of [[people/YHVH|God]] with Obed-Edom, and the treasures of the king's house, the hostages also, and returned to Samaria. ^24

[[people/Amaziah|Amaziah]] the son of [[people/Joash_3|Joash]] king of Judah lived after the death of [[people/Joash_4|Joash]] son of [[people/Jehoahaz|Jehoahaz]] king of Israel fifteen years. ^25

Now the rest of the acts of [[people/Amaziah|Amaziah]], first and last, behold, aren't they written in the book of the kings of Judah and Israel? ^26

Now from the time that [[people/Amaziah|Amaziah]] did turn away from following Yahweh they made a conspiracy against him in Jerusalem; and he fled to Lachish:  but they sent after him to Lachish, and killed him there. ^27

They brought him on horses, and buried him with his fathers in the city of Judah. ^28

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