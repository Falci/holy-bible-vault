---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 28
verses: 25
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
## Chapter 28
It happened in those days, that the Philistines gathered their armies together for warfare, to fight with Israel. [[people/Achish|Achish]] said to [[people/David|David]], Know you assuredly, that you shall go out with me in the army, you and your men. ^1

[[people/David|David]] said to [[people/Achish|Achish]], Therefore you shall know what your servant will do.  Achish said to David, Therefore will I make you keeper of my head for ever. ^2

Now [[people/Samuel_2|Samuel]] was dead, and all Israel had lamented him, and buried him in Ramah, even in his own city.  [[people/Saul|Saul]] had put away those who had familiar spirits, and the wizards, out of the land. ^3

The Philistines gathered themselves together, and came and encamped in Shunem:  and [[people/Saul|Saul]] gathered all Israel together, and they encamped in Gilboa. ^4

When [[people/Saul|Saul]] saw the army of the Philistines, he was afraid, and his heart trembled greatly. ^5

When [[people/Saul|Saul]] inquired of Yahweh, Yahweh didn't answer him, neither by dreams, nor by Urim, nor by prophets. ^6

Then said [[people/Saul|Saul]] to his servants, Seek me a woman who has a familiar spirit, that I may go to her, and inquire of her. His servants said to him, Behold, there is a woman who has a familiar spirit at Endor. ^7

[[people/Saul|Saul]] disguised himself, and put on other clothing, and went, he and two men with him, and they came to the woman by night: and he said, Please divine to me by the familiar spirit, and bring me up whoever I shall name to you. ^8

The woman said to him, Behold, you know what [[people/Saul|Saul]] has done, how he has cut off those who have familiar spirits, and the wizards, out of the land:  why then lay you a snare for my life, to cause me to die? ^9

[[people/Saul|Saul]] swore to her by Yahweh, saying, As Yahweh lives, there shall no punishment happen to you for this thing. ^10

Then said the woman, Whom shall I bring up to you? He said, Bring me up [[people/Samuel_2|Samuel]]. ^11

When the woman saw [[people/Samuel_2|Samuel]], she cried with a loud voice; and the woman spoke to [[people/Saul|Saul]], saying, Why have you deceived me? for you are Saul. ^12

The king said to her, Don't be afraid:  for what do you see? The woman said to [[people/Saul|Saul]], I see a god coming up out of the earth. ^13

He said to her, What form is he of?  She said, An old man comes up; and he is covered with a robe.  [[people/Saul|Saul]] perceived that it was [[people/Samuel_2|Samuel]], and he bowed with his face to the ground, and did obeisance. ^14

[[people/Samuel_2|Samuel]] said to [[people/Saul|Saul]], Why have you disquieted me, to bring me up? Saul answered, I am sore distressed; for the Philistines make war against me, and [[people/YHVH|God]] is departed from me, and answers me no more, neither by prophets, nor by dreams: therefore I have called you, that you may make known to me what I shall do. ^15

[[people/Samuel_2|Samuel]] said, Why then do you ask of me, seeing Yahweh is departed from you, and is become your adversary? ^16

Yahweh has done to you, as he spoke by me:  and Yahweh has torn the kingdom out of your hand, and given it to your neighbor, even to [[people/David|David]]. ^17

Because you didn't obey the voice of Yahweh, and didn't execute his fierce wrath on [[people/Amalek|Amalek]], therefore has Yahweh done this thing to you this day. ^18

Moreover Yahweh will deliver Israel also with you into the hand of the Philistines; and tomorrow shall you and your sons be with me: Yahweh will deliver the army of Israel also into the hand of the Philistines. ^19

Then [[people/Saul|Saul]] fell immediately his full length on the earth, and was sore afraid, because of the words of Samuel: and there was no strength in him; for he had eaten no bread all the day, nor all the night. ^20

The woman came to [[people/Saul|Saul]], and saw that he was sore troubled, and said to him, Behold, your handmaid has listened to your voice, and I have put my life in my hand, and have listened to your words which you spoke to me. ^21

Now therefore, please listen also to the voice of your handmaid, and let me set a morsel of bread before you; and eat, that you may have strength, when you go on your way. ^22

But he refused, and said, I will not eat.  But his servants, together with the woman, constrained him; and he listened to their voice.  So he arose from the earth, and sat on the bed. ^23

The woman had a fattened calf in the house; and she hurried, and killed it; and she took flour, and kneaded it, and did bake unleavened bread of it: ^24

and she brought it before [[people/Saul|Saul]], and before his servants; and they ate.  Then they rose up, and went away that night. ^25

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