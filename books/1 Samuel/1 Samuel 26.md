---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 26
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
## Chapter 26
The Ziphites came to [[people/Saul|Saul]] to Gibeah, saying, Doesn't [[people/David|David]] hide himself in the hill of Hachilah, which is before the desert? ^1

Then [[people/Saul|Saul]] arose, and went down to the wilderness of Ziph, having three thousand chosen men of Israel with him, to seek [[people/David|David]] in the wilderness of Ziph. ^2

[[people/Saul|Saul]] encamped in the hill of Hachilah, which is before the desert, by the way.  But [[people/David|David]] abode in the wilderness, and he saw that Saul came after him into the wilderness. ^3

[[people/David|David]] therefore sent out spies, and understood that [[people/Saul|Saul]] was come of a certainty. ^4

[[people/David|David]] arose, and came to the place where [[people/Saul|Saul]] had encamped; and David saw the place where Saul lay, and [[people/Abner|Abner]] the son of [[people/Ner|Ner]], the captain of his army:  and Saul lay within the place of the wagons, and the people were encamped round about him. ^5

Then answered [[people/David|David]] and said to [[people/Ahimelech_2|Ahimelech]] the Hittite, and to [[people/Abishai|Abishai]] the son of [[people/Zeruiah|Zeruiah]], brother to [[people/Joab|Joab]], saying, Who will go down with me to [[people/Saul|Saul]] to the camp? Abishai said, I will go down with you. ^6

So [[people/David|David]] and [[people/Abishai|Abishai]] came to the people by night: and, behold, [[people/Saul|Saul]] lay sleeping within the place of the wagons, with his spear stuck in the ground at his head; and [[people/Abner|Abner]] and the people lay round about him. ^7

Then said [[people/Abishai|Abishai]] to [[people/David|David]], [[people/YHVH|God]] has delivered up your enemy into your hand this day:  now therefore please let me strike him with the spear to the earth at one stroke, and I will not strike him the second time. ^8

[[people/David|David]] said to [[people/Abishai|Abishai]], Don't destroy him; for who can put forth his hand against Yahweh's anointed, and be guiltless? ^9

[[people/David|David]] said, As Yahweh lives, Yahweh will strike him; or his day shall come to die; or he shall go down into battle and perish. ^10

Yahweh forbid that I should put forth my hand against Yahweh's anointed:  but now please take the spear that is at his head, and the jar of water, and let us go. ^11

So [[people/David|David]] took the spear and the jar of water from [[people/Saul|Saul]]'s head; and they got them away:  and no man saw it, nor knew it, neither did any awake; for they were all asleep, because a deep sleep from Yahweh was fallen on them. ^12

Then [[people/David|David]] went over to the other side, and stood on the top of the mountain afar off; a great space being between them; ^13

and [[people/David|David]] cried to the people, and to [[people/Abner|Abner]] the son of [[people/Ner|Ner]], saying, Don't you answer, Abner?  Then Abner answered, Who are you who cries to the king? ^14

[[people/David|David]] said to [[people/Abner|Abner]], Aren't you a [valiant] man? and who is like you in Israel? why then have you not kept watch over your lord, the king? for there came one of the people in to destroy the king your lord. ^15

This thing isn't good that you have done.  As Yahweh lives, you are worthy to die, because you have not kept watch over your lord, Yahweh's anointed.  Now see where the king's spear is, and the jar of water that was at his head. ^16

[[people/Saul|Saul]] knew [[people/David|David]]'s voice, and said, Is this your voice, my son David?  David said, It is my voice, my lord, O king. ^17

He said, Why does my lord pursue after his servant? for what have I done? or what evil is in my hand? ^18

Now therefore, please let my lord the king hear the words of his servant.  If it be Yahweh that has stirred you up against me, let him accept an offering:  but if it be the children of men, cursed be they before Yahweh: for they have driven me out this day that I shouldn't cling to Yahweh's inheritance, saying, Go, serve other gods. ^19

Now therefore, don't let my blood fall to the earth away from the presence of Yahweh:  for the king of Israel is come out to seek a flea, as when one does hunt a partridge in the mountains. ^20

Then said [[people/Saul|Saul]], I have sinned:  return, my son [[people/David|David]]; for I will no more do you harm, because my life was precious in your eyes this day:  behold, I have played the fool, and have erred exceedingly. ^21

[[people/David|David]] answered, Behold the spear, O king! let then one of the young men come over and get it. ^22

Yahweh will render to every man his righteousness and his faithfulness; because Yahweh delivered you into my hand today, and I wouldn't put forth my hand against Yahweh's anointed. ^23

Behold, as your life was much set by this day in my eyes, so let my life be much set by in the eyes of Yahweh, and let him deliver me out of all oppression. ^24

Then [[people/Saul|Saul]] said to [[people/David|David]], Blessed be you, my son David: you shall both do mightily, and shall surely prevail. So David went his way, and Saul returned to his place. ^25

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