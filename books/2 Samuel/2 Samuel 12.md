---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 12
verses: 31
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
## Chapter 12
Yahweh sent [[people/Nathan_2|Nathan]] to [[people/David|David]].  He came to him, and said to him, "There were two men in one city; the one rich, and the other poor. ^1

The rich man had very many flocks and herds, ^2

but the poor man had nothing, except one little ewe lamb, which he had bought and raised.  It grew up together with him, and with his children.  It ate of his own food, drank of his own cup, and lay in his bosom, and was to him like a daughter. ^3

A traveler came to the rich man, and he spared to take of his own flock and of his own herd, to dress for the wayfaring man who had come to him, but took the poor man's lamb, and dressed it for the man who had come to him." ^4

[[people/David|David]]'s anger was greatly kindled against the man, and he said to [[people/Nathan_2|Nathan]], "As Yahweh lives, the man who has done this is worthy to die! ^5

He shall restore the lamb fourfold, because he did this thing, and because he had no pity!" ^6

[[people/Nathan_2|Nathan]] said to [[people/David|David]], "You are the man.  This is what Yahweh, the God of Israel, says:  'I anointed you king over Israel, and I delivered you out of the hand of [[people/Saul|Saul]]. ^7

I gave you your master's house, and your master's wives into your bosom, and gave you the house of Israel and of Judah; and if that would have been too little, I would have added to you many more such things. ^8

Why have you despised the word of Yahweh, to do that which is evil in his sight?  You have struck [[people/Uriah|Uriah]] the Hittite with the sword, and have taken his wife to be your wife, and have slain him with the sword of the children of [[people/Ben-ammi|Ammon]]. ^9

Now therefore the sword will never depart from your house, because you have despised me, and have taken the wife of [[people/Uriah|Uriah]] the Hittite to be your wife.' ^10

This is what Yahweh says:  'Behold, I will raise up evil against you out of your own house; and I will take your wives before your eyes, and give them to your neighbor, and he will lie with your wives in the sight of this sun. ^11

For you did it secretly, but I will do this thing before all Israel, and before the sun.'" ^12

[[people/David|David]] said to [[people/Nathan_2|Nathan]], "I have sinned against Yahweh." Nathan said to David, "Yahweh also has put away your sin. You will not die. ^13

However, because by this deed you have given great occasion to Yahweh's enemies to blaspheme, the child also who is born to you shall surely die." ^14

[[people/Nathan_2|Nathan]] departed to his house.  Yahweh struck the child that [[people/Uriah|Uriah]]'s wife bore to [[people/David|David]], and it was very sick. ^15

[[people/David|David]] therefore begged [[people/YHVH|God]] for the child; and David fasted, and went in, and lay all night on the earth. ^16

The elders of his house arose, [and stood] beside him, to raise him up from the earth:  but he would not, neither did he eat bread with them. ^17

It happened on the seventh day, that the child died. The servants of [[people/David|David]] feared to tell him that the child was dead; for they said, Behold, while the child was yet alive, we spoke to him, and he didn't listen to our voice: how will he then vex himself, if we tell him that the child is dead! ^18

But when [[people/David|David]] saw that his servants were whispering together, David perceived that the child was dead; and David said to his servants, Is the child dead?  They said, He is dead. ^19

Then [[people/David|David]] arose from the earth, and washed, and anointed himself, and changed his clothing; and he came into the house of Yahweh, and worshiped:  then he came to his own house; and when he required, they set bread before him, and he ate. ^20

Then said his servants to him, What thing is this that you have done? you did fast and weep for the child, while it was alive; but when the child was dead, you did rise and eat bread. ^21

He said, While the child was yet alive, I fasted and wept: for I said, Who knows whether Yahweh will not be gracious to me, that the child may live? ^22

But now he is dead, why should I fast? can I bring him back again? I shall go to him, but he will not return to me. ^23

[[people/David|David]] comforted [[people/Bathsheba|Bathsheba]] his wife, and went in to her, and lay with her:  and she bore a son, and he called his name [[people/Solomon|Solomon]]. Yahweh loved him; ^24

and he sent by the hand of [[people/Nathan_2|Nathan]] the prophet; and he named him [[people/Solomon|Jedidiah]], for Yahweh's sake. ^25

Now [[people/Joab|Joab]] fought against Rabbah of the children of [[people/Ben-ammi|Ammon]], and took the royal city. ^26

[[people/Joab|Joab]] sent messengers to [[people/David|David]], and said, I have fought against Rabbah; yes, I have taken the city of waters. ^27

Now therefore gather the rest of the people together, and encamp against the city, and take it; lest I take the city, and it be called after my name. ^28

[[people/David|David]] gathered all the people together, and went to Rabbah, and fought against it, and took it. ^29

He took the crown of their king from off his head; and the weight of it was a talent of gold, and [in it were] precious stones; and it was set on [[people/David|David]]'s head. He brought forth the spoil of the city, exceeding much. ^30

He brought forth the people who were therein, and put them under saws, and under harrows of iron, and under axes of iron, and made them pass through the brick kiln: and thus did he to all the cities of the children of [[people/Ben-ammi|Ammon]]. [[people/David|David]] and all the people returned to Jerusalem. ^31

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