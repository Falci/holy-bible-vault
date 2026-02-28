---
type: chapter
book: Ruth 
book_id: 8 
chapter: 2
verses: 23
---
# Ruth 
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
[[people/Naomi|Naomi]] had a kinsman of her husband's, a mighty man of wealth, of the family of [[people/Elimelech|Elimelech]], and his name was [[people/Boaz|Boaz]]. ^1

[[people/Ruth|Ruth]] the Moabitess said to [[people/Naomi|Naomi]], Let me now go to the field, and glean among the ears of grain after him in whose sight I shall find favor.  She said to her, Go, my daughter. ^2

She went, and came and gleaned in the field after the reapers: and she happened to come to the portion of the field belonging to [[people/Boaz|Boaz]], who was of the family of [[people/Elimelech|Elimelech]]. ^3

Behold, [[people/Boaz|Boaz]] came from Bethlehem, and said to the reapers, Yahweh be with you.  They answered him, Yahweh bless you. ^4

Then said [[people/Boaz|Boaz]] to his servant who was set over the reapers, Whose young lady is this? ^5

The servant who was set over the reapers answered, It is the Moabite lady who came back with [[people/Naomi|Naomi]] out of the country of Moab: ^6

She said, Please let me glean and gather after the reapers among the sheaves.  So she came, and has continued even from the morning until now, except that she stayed a little in the house. ^7

Then said [[people/Boaz|Boaz]] to [[people/Ruth|Ruth]], Don't you hear, my daughter? Don't go to glean in another field, neither pass from hence, but abide here fast by my maidens. ^8

Let your eyes be on the field that they reap, and go after them: haven't I charged the young men that they shall not touch you? and when you are thirsty, go to the vessels, and drink of that which the young men have drawn. ^9

Then she fell on her face, and bowed herself to the ground, and said to him, Why have I found favor in your sight, that you should take knowledge of me, seeing I am a foreigner? ^10

[[people/Boaz|Boaz]] answered her, It has fully been shown me, all that you have done to your mother-in-law since the death of your husband; and how you have left your father and your mother, and the land of your birth, and have come to a people that you didn't know before. ^11

Yahweh recompense your work, and a full reward be given you of Yahweh, the God of Israel, under whose wings you are come to take refuge. ^12

Then she said, Let me find favor in your sight, my lord, because you have comforted me, and because you have spoken kindly to your handmaid, though I am not as one of your handmaidens. ^13

At meal time [[people/Boaz|Boaz]] said to her, Come here, and eat of the bread, and dip your morsel in the vinegar.  She sat beside the reapers, and they reached her parched grain, and she ate, and was sufficed, and left of it. ^14

When she was risen up to glean, [[people/Boaz|Boaz]] commanded his young men, saying, Let her glean even among the sheaves, and don't reproach her. ^15

Also pull out some for her from the bundles, and leave it, and let her glean, and don't rebuke her. ^16

So she gleaned in the field until even; and she beat out that which she had gleaned, and it was about an ephah of barley. ^17

She took it up, and went into the city; and her mother-in-law saw what she had gleaned:  and she brought forth and gave to her that which she had left after she was sufficed. ^18

Her mother-in-law said to her, Where have you gleaned today? and where have you worked? blessed be he who did take knowledge of you. She shown her mother-in-law with whom she had worked, and said, The man's name with whom I worked today is [[people/Boaz|Boaz]]. ^19

[[people/Naomi|Naomi]] said to her daughter-in-law, Blessed be he of Yahweh, who has not left off his kindness to the living and to the dead. Naomi said to her, The man is a close relative to us, one of our near kinsmen. ^20

[[people/Ruth|Ruth]] the Moabitess said, Yes, he said to me, You shall keep fast by my young men, until they have ended all my harvest. ^21

[[people/Naomi|Naomi]] said to [[people/Ruth|Ruth]] her daughter-in-law, It is good, my daughter, that you go out with his maidens, and that they not meet you in any other field. ^22

So she kept fast by the maidens of [[people/Boaz|Boaz]], to glean to the end of barley harvest and of wheat harvest; and she lived with her mother-in-law. ^23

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