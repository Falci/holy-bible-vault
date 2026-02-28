---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 8
verses: 29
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
## Chapter 8
Now [[people/Elisha|Elisha]] had spoken to the woman, whose son he had restored to life, saying, Arise, and go you and your household, and sojourn wherever you can sojourn:  for Yahweh has called for a famine; and it shall also come on the land seven years. ^1

The woman arose, and did according to the word of the [[people/Elisha|man of God]]; and she went with her household, and sojourned in the land of the Philistines seven years. ^2

It happened at the seven years' end, that the woman returned out of the land of the Philistines:  and she went forth to cry to the king for her house and for her land. ^3

Now the king was talking with [[people/Gehazi|Gehazi]] the servant of the [[people/Elisha|man of God]], saying, Please tell me all the great things that [[people/Elisha|Elisha]] has done. ^4

It happened, as he was telling the king how he had restored to life him who was dead, that behold, the woman, whose son he had restored to life, cried to the king for her house and for her land. [[people/Gehazi|Gehazi]] said, My lord, O king, this is the woman, and this is her son, whom [[people/Elisha|Elisha]] restored to life. ^5

When the king asked the woman, she told him.  So the king appointed to her a certain officer, saying, Restore all that was hers, and all the fruits of the field since the day that she left the land, even until now. ^6

[[people/Elisha|Elisha]] came to Damascus; and Benhadad the king of Syria was sick; and it was told him, saying, The [[people/Elisha|man of God]] is come here. ^7

The king said to [[people/Hazael|Hazael]], Take a present in your hand, and go, meet the [[people/Elisha|man of God]], and inquire of Yahweh by him, saying, Shall I recover of this sickness? ^8

So [[people/Hazael|Hazael]] went to meet him, and took a present with him, even of every good thing of Damascus, forty camels' burden, and came and stood before him, and said, Your son Benhadad king of Syria has sent me to you, saying, Shall I recover of this sickness? ^9

[[people/Elisha|Elisha]] said to him, Go, tell him, You shall surely recover; however Yahweh has shown me that he shall surely die. ^10

He settled his gaze steadfastly [on him], until he was ashamed: and the [[people/Elisha|man of God]] wept. ^11

[[people/Hazael|Hazael]] said, Why weeps my lord?  He answered, Because I know the evil that you will do to the children of Israel: their strongholds will you set on fire, and their young men will you kill with the sword, and will dash in pieces their little ones, and rip up their women with child. ^12

[[people/Hazael|Hazael]] said, But what is your servant, who is but a dog, that he should do this great thing?  [[people/Elisha|Elisha]] answered, Yahweh has shown me that you shall be king over Syria. ^13

Then he departed from [[people/Elisha|Elisha]], and came to his master; who said to him, What said Elisha to you?  He answered, He told me that you would surely recover. ^14

It happened on the next day, that he took the coverlet, and dipped it in water, and spread it on his face, so that he died: and [[people/Hazael|Hazael]] reigned in his place. ^15

In the fifth year of [[people/Jehoram_2|Joram]] the son of [[people/Ahab|Ahab]] king of Israel, [[people/Jehoshaphat_3|Jehoshaphat]] being then king of Judah, [[people/Jehoram|Jehoram]] the son of Jehoshaphat king of Judah began to reign. ^16

Thirty-two years old was he when he began to reign; and he reigned eight years in Jerusalem. ^17

He walked in the way of the kings of Israel, as did the house of [[people/Ahab|Ahab]]:  for he had the daughter of Ahab as wife; and he did that which was evil in the sight of Yahweh. ^18

However Yahweh would not destroy Judah, for [[people/David|David]] his servant's sake, as he promised him to give to him a lamp for his children always. ^19

In his days Edom revolted from under the hand of Judah, and made a king over themselves. ^20

Then [[people/Jehoram|Joram]] passed over to Zair, and all his chariots with him: and he rose up by night, and struck the Edomites who surrounded him, and the captains of the chariots; and the people fled to their tents. ^21

So Edom revolted from under the hand of Judah to this day. Then did Libnah revolt at the same time. ^22

The rest of the acts of [[people/Jehoram|Joram]], and all that he did, aren't they written in the book of the chronicles of the kings of Judah? ^23

[[people/Jehoram|Joram]] slept with his fathers, and was buried with his fathers in the city of [[people/David|David]]; and [[people/Ahaziah_2|Ahaziah]] his son reigned in his place. ^24

In the twelfth year of [[people/Jehoram|Joram]] the son of [[people/Ahab|Ahab]] king of Israel did [[people/Ahaziah_2|Ahaziah]] the son of Jehoram king of Judah begin to reign. ^25

Twenty-two years old was [[people/Ahaziah_2|Ahaziah]] when he began to reign; and he reigned one year in Jerusalem.  His mother's name was [[people/Athaliah|Athaliah]] the daughter of [[people/Omri|Omri]] king of Israel. ^26

He walked in the way of the house of [[people/Ahab|Ahab]], and did that which was evil in the sight of Yahweh, as did the house of Ahab; for he was the son-in-law of the house of Ahab. ^27

He went with [[people/Jehoram_2|Joram]] the son of [[people/Ahab|Ahab]] to war against [[people/Hazael|Hazael]] king of Syria at Ramoth Gilead:  and the Syrians wounded Joram. ^28

[[people/Jehoram_2|King Joram]] returned to be healed in Jezreel of the wounds which the Syrians had given him at Ramah, when he fought against Hazael king of Syria.  Ahaziah the son of Jehoram king of Judah went down to see Joram the son of Ahab in Jezreel, because he was sick. ^29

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