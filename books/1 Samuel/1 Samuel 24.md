---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 24
verses: 22
---
# 1 Samuel 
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
## Chapter 24
It happened, when [[people/Saul|Saul]] was returned from following the Philistines, that it was told him, saying, Behold, [[people/David|David]] is in the wilderness of En Gedi. ^1

Then [[people/Saul|Saul]] took three thousand chosen men out of all Israel, and went to seek [[people/David|David]] and his men on the rocks of the wild goats. ^2

He came to the sheep pens by the way, where was a cave; and [[people/Saul|Saul]] went in to relieve himself.  Now [[people/David|David]] and his men were abiding in the innermost parts of the cave. ^3

The men of [[people/David|David]] said to him, Behold, the day of which Yahweh said to you, Behold, I will deliver your enemy into your hand, and you shall do to him as it shall seem good to you. Then David arose, and cut off the skirt of [[people/Saul|Saul]]'s robe secretly. ^4

It happened afterward, that [[people/David|David]]'s heart struck him, because he had cut off [[people/Saul|Saul]]'s skirt. ^5

He said to his men, Yahweh forbid that I should do this thing to my lord, Yahweh's anointed, to put forth my hand against him, seeing he is Yahweh's anointed. ^6

So [[people/David|David]] checked his men with these words, and didn't allow them to rise against [[people/Saul|Saul]].  Saul rose up out of the cave, and went on his way. ^7

[[people/David|David]] also arose afterward, and went out of the cave, and cried after [[people/Saul|Saul]], saying, My lord the king.  When Saul looked behind him, David bowed with his face to the earth, and did obeisance. ^8

[[people/David|David]] said to [[people/Saul|Saul]], Why listen you to men's words, saying, Behold, David seeks your hurt? ^9

Behold, this day your eyes have seen how that Yahweh had delivered you today into my hand in the cave: and some bade me kill you; but [my eye] spared you; and I said, I will not put forth my hand against my lord; for he is Yahweh's anointed. ^10

Moreover, my father, behold, yes, see the skirt of your robe in my hand; for in that I cut off the skirt of your robe, and didn't kill you, know you and see that there is neither evil nor disobedience in my hand, and I have not sinned against you, though you hunt after my life to take it. ^11

Yahweh judge between me and you, and Yahweh avenge me of you; but my hand shall not be on you. ^12

As says the proverb of the ancients, Out of the wicked comes forth wickedness; but my hand shall not be on you. ^13

After whom is the king of Israel come out? after whom do you pursue? after a dead dog, after a flea. ^14

Yahweh therefore be judge, and give sentence between me and you, and see, and plead my cause, and deliver me out of your hand. ^15

It came to pass, when [[people/David|David]] had made an end of speaking these words to [[people/Saul|Saul]], that Saul said, Is this your voice, my son David?  Saul lifted up his voice, and wept. ^16

He said to [[people/David|David]], You are more righteous than I; for you have rendered to me good, whereas I have rendered to you evil. ^17

You have declared this day how that you have dealt well with me, because when Yahweh had delivered me up into your hand, you didn't kill me. ^18

For if a man finds his enemy, will he let him go away unharmed? Therefore may Yahweh reward you good for that which you have done to me this day. ^19

Now, behold, I know that you shall surely be king, and that the kingdom of Israel shall be established in your hand. ^20

Swear now therefore to me by Yahweh, that you will not cut off my seed after me, and that you will not destroy my name out of my father's house. ^21

[[people/David|David]] swore to [[people/Saul|Saul]].  Saul went home; but David and his men got them up to the stronghold. ^22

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