---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 3
verses: 39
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
## Chapter 3
Now there was long war between the house of [[people/Saul|Saul]] and the house of [[people/David|David]]:  and David grew stronger and stronger, but the house of Saul grew weaker and weaker. ^1

To [[people/David|David]] were sons born in Hebron:  and his firstborn was [[people/Amnon|Amnon]], of [[people/Ahinoam_2|Ahinoam]] the Jezreelitess; ^2

and his second, [[people/Chileab|Chileab]], of [[people/Abigail|Abigail]] the wife of [[people/Nabal|Nabal]] the Carmelite; and the third, [[people/Absalom|Absalom]] the son of [[people/Maacah_2|Maacah]] the daughter of [[people/Talmai_2|Talmai]] king of Geshur; ^3

and the fourth, [[people/Adonijah|Adonijah]] the son of [[people/Haggith|Haggith]]; and the fifth, [[people/Shephatiah|Shephatiah]] the son of [[people/Abital|Abital]]; ^4

and the sixth, [[people/Ithream|Ithream]], of [[people/Eglah|Eglah]], [[people/David|David]]'s wife. These were born to David in Hebron. ^5

It happened, while there was war between the house of [[people/Saul|Saul]] and the house of [[people/David|David]], that [[people/Abner|Abner]] made himself strong in the house of Saul. ^6

Now [[people/Saul|Saul]] had a concubine, whose name was [[people/Rizpah|Rizpah]], the daughter of [[people/Aiah_2|Aiah]]:  and [Ishbosheth] said to [[people/Abner|Abner]], Why have you gone in to my father's concubine? ^7

Then was [[people/Abner|Abner]] very angry for the words of Ishbosheth, and said, Am I a dog's head that belongs to Judah?  This day do I show kindness to the house of [[people/Saul|Saul]] your father, to his brothers, and to his friends, and have not delivered you into the hand of [[people/David|David]]; and yet you charge me this day with a fault concerning this woman. ^8

[[people/YHVH|God]] do so to [[people/Abner|Abner]], and more also, if, as Yahweh has sworn to [[people/David|David]], I don't do even so to him; ^9

to transfer the kingdom from the house of [[people/Saul|Saul]], and to set up the throne of [[people/David|David]] over Israel and over Judah, from Dan even to Beersheba. ^10

He could not answer [[people/Abner|Abner]] another word, because he feared him. ^11

[[people/Abner|Abner]] sent messengers to [[people/David|David]] on his behalf, saying, Whose is the land? saying [also], Make your league with me, and behold, my hand shall be with you, to bring about all Israel to you. ^12

He said, Well; I will make a league with you; but one thing I require of you:  that is, you shall not see my face, except you first bring [[people/Michal|Michal]], [[people/Saul|Saul]]'s daughter, when you come to see my face. ^13

[[people/David|David]] sent messengers to Ishbosheth, [[people/Saul|Saul]]'s son, saying, Deliver me my wife [[people/Michal|Michal]], whom I pledged to be married to me for one hundred foreskins of the Philistines. ^14

Ishbosheth sent, and took her from her husband, even from [[people/Palti_2|Paltiel]] the son of [[people/Laish|Laish]]. ^15

Her husband went with her, weeping as he went, and followed her to Bahurim.  Then said [[people/Abner|Abner]] to him, Go, return: and he returned. ^16

[[people/Abner|Abner]] had communication with the elders of Israel, saying, In times past you sought for [[people/David|David]] to be king over you: ^17

now then do it; for Yahweh has spoken of [[people/David|David]], saying, By the hand of my servant David I will save my people Israel out of the hand of the Philistines, and out of the hand of all their enemies. ^18

[[people/Abner|Abner]] also spoke in the ears of Benjamin:  and Abner went also to speak in the ears of [[people/David|David]] in Hebron all that seemed good to Israel, and to the whole house of Benjamin. ^19

So [[people/Abner|Abner]] came to [[people/David|David]] to Hebron, and twenty men with him. David made Abner and the men who were with him a feast. ^20

[[people/Abner|Abner]] said to [[people/David|David]], I will arise and go, and will gather all Israel to my lord the king, that they may make a covenant with you, and that you may reign over all that your soul desires. David sent Abner away; and he went in peace. ^21

Behold, the servants of [[people/David|David]] and [[people/Joab|Joab]] came from a foray, and brought in a great spoil with them:  but [[people/Abner|Abner]] was not with David in Hebron; for he had sent him away, and he was gone in peace. ^22

When [[people/Joab|Joab]] and all the army who was with him had come, they told Joab, saying, [[people/Abner|Abner]] the son of [[people/Ner|Ner]] came to the king, and he has sent him away, and he is gone in peace. ^23

Then [[people/Joab|Joab]] came to the king, and said, What have you done? behold, Abner came to you; why is it that you have sent him away, and he is quite gone? ^24

You know [[people/Abner|Abner]] the son of [[people/Ner|Ner]], that he came to deceive you, and to know your going out and your coming in, and to know all that you do. ^25

When [[people/Joab|Joab]] was come out from [[people/David|David]], he sent messengers after [[people/Abner|Abner]], and they brought him back from the well of Sirah: but David didn't know it. ^26

When [[people/Abner|Abner]] was returned to Hebron, [[people/Joab|Joab]] took him aside into the midst of the gate to speak with him quietly, and struck him there in the body, so that he died, for the blood of [[people/Asahel|Asahel]] his brother. ^27

Afterward, when [[people/David|David]] heard it, he said, I and my kingdom are guiltless before Yahweh forever of the blood of [[people/Abner|Abner]] the son of [[people/Ner|Ner]]: ^28

let it fall on the head of [[people/Joab|Joab]], and on all his father's house; and let there not fail from the house of Joab one who has an issue, or who is a leper, or who leans on a staff, or who falls by the sword, or who lacks bread. ^29

So [[people/Joab|Joab]] and [[people/Abishai|Abishai]] his brother killed [[people/Abner|Abner]], because he had killed their brother [[people/Asahel|Asahel]] at Gibeon in the battle. ^30

[[people/David|David]] said to [[people/Joab|Joab]], and to all the people who were with him, Tear your clothes, and gird you with sackcloth, and mourn before [[people/Abner|Abner]].  [[people/David|King David]] followed the bier. ^31

They buried [[people/Abner|Abner]] in Hebron:  and the king lifted up his voice, and wept at the grave of Abner; and all the people wept. ^32

The king lamented for [[people/Abner|Abner]], and said, Should Abner die as a fool dies? ^33

Your hands were not bound, nor your feet put into fetters. As a man falls before the children of iniquity, so you fell. All the people wept again over him. ^34

All the people came to cause [[people/David|David]] to eat bread while it was yet day; but David swore, saying, [[people/YHVH|God]] do so to me, and more also, if I taste bread, or anything else, until the sun be down. ^35

All the people took notice of it, and it pleased them; as whatever the king did pleased all the people. ^36

So all the people and all Israel understood that day that it was not of the king to kill [[people/Abner|Abner]] the son of [[people/Ner|Ner]]. ^37

The king said to his servants, "Don't you know that there a prince and a great man has fallen this day in Israel? ^38

I am this day weak, though anointed king; and these men the sons of [[people/Zeruiah|Zeruiah]] are too hard for me.  May Yahweh reward the evil-doer according to his wickedness." ^39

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