---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 1
verses: 27
---
# 2 Samuel 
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
## Chapter 1
It happened after the death of [[people/Saul|Saul]], when [[people/David|David]] was returned from the slaughter of the Amalekites, and David had abode two days in Ziklag; ^1

it happened on the third day, that behold, a man came out of the camp from [[people/Saul|Saul]], with his clothes torn, and earth on his head: and so it was, when he came to [[people/David|David]], that he fell to the earth, and did obeisance. ^2

[[people/David|David]] said to him, From whence come you?  He said to him, Out of the camp of Israel am I escaped. ^3

[[people/David|David]] said to him, How went the matter?  Please tell me. He answered, The people are fled from the battle, and many of the people also are fallen and dead; and [[people/Saul|Saul]] and [[people/Jonathan_2|Jonathan]] his son are dead also. ^4

[[people/David|David]] said to the young man who told him, How know you that [[people/Saul|Saul]] and [[people/Jonathan_2|Jonathan]] his son are dead? ^5

The young man who told him said, As I happened by chance on Mount Gilboa, behold, [[people/Saul|Saul]] was leaning on his spear; and behold, the chariots and the horsemen followed hard after him. ^6

When he looked behind him, he saw me, and called to me. I answered, Here am I. ^7

He said to me, Who are you?  I answered him, I am an Amalekite. ^8

He said to me, Stand, I pray you, beside me, and kill me; for anguish has taken hold of me, because my life is yet whole in me. ^9

So I stood beside him, and killed him, because I was sure that he could not live after that he was fallen: and I took the crown that was on his head, and the bracelet that was on his arm, and have brought them here to my lord. ^10

Then [[people/David|David]] took hold on his clothes, and tore them; and likewise all the men who were with him: ^11

and they mourned, and wept, and fasted until even, for [[people/Saul|Saul]], and for [[people/Jonathan_2|Jonathan]] his son, and for the people of Yahweh, and for the house of Israel; because they were fallen by the sword. ^12

[[people/David|David]] said to the young man who told him, Whence are you? He answered, I am the son of a foreigner, an Amalekite. ^13

David said to him, How were you not afraid to put forth your hand to destroy Yahweh's anointed? ^14

[[people/David|David]] called one of the young men, and said, Go near, and fall on him.  He struck him, so that he died. ^15

[[people/David|David]] said to him, Your blood be on your head; for your mouth has testified against you, saying, I have slain Yahweh's anointed. ^16

[[people/David|David]] lamented with this lamentation over [[people/Saul|Saul]] and over [[people/Jonathan_2|Jonathan]] his son ^17

(and he bade them teach the children of Judah [the song of] the bow:  behold, it is written in the book of [[people/Jashar|Jashar]]): ^18

Your glory, Israel, is slain on your high places! How the mighty have fallen! ^19

Don't tell it in Gath.  Don't publish it in the streets of Ashkelon, lest the daughters of the Philistines rejoice, lest the daughters of the uncircumcised triumph. ^20

You mountains of Gilboa, let there be no dew nor rain on you, neither fields of offerings; For there the shield of the mighty was vilely cast away, The shield of [[people/Saul|Saul]] was not anointed with oil. ^21

From the blood of the slain, from the fat of the mighty, [[people/Jonathan_2|Jonathan]]'s bow didn't turn back.  [[people/Saul|Saul]]'s sword didn't return empty. ^22

[[people/Saul|Saul]] and [[people/Jonathan_2|Jonathan]] were lovely and pleasant in their lives. In their death, they were not divided.  They were swifter than eagles.  They were stronger than lions. ^23

You daughters of Israel, weep over [[people/Saul|Saul]], who clothed you in scarlet delicately, who put ornaments of gold on your clothing. ^24

How are the mighty fallen in the midst of the battle! [[people/Jonathan_2|Jonathan]] is slain on your high places. ^25

I am distressed for you, my brother [[people/Jonathan_2|Jonathan]].  You have been very pleasant to me.  Your love to me was wonderful, passing the love of women. ^26

How are the mighty fallen, and the weapons of war perished! ^27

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