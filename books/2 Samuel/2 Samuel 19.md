---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 19
verses: 43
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
## Chapter 19
It was told [[people/Joab|Joab]], Behold, the king weeps and mourns for [[people/Absalom|Absalom]]. ^1

The victory that day was turned into mourning to all the people; for the people heard say that day, The king grieves for his son. ^2

The people got them by stealth that day into the city, as people who are ashamed steal away when they flee in battle. ^3

The king covered his face, and the king cried with a loud voice, my son [[people/Absalom|Absalom]], Absalom, my son, my son! ^4

[[people/Joab|Joab]] came into the house to the king, and said, You have shamed this day the faces of all your servants, who this day have saved your life, and the lives of your sons and of your daughters, and the lives of your wives, and the lives of your concubines; ^5

in that you love those who hate you, and hate those who love you. For you have declared this day, that princes and servants are nothing to you:  for this day I perceive that if [[people/Absalom|Absalom]] had lived, and all we had died this day, then it had pleased you well. ^6

Now therefore arise, go forth, and speak comfortably to your servants; for I swear by Yahweh, if you don't go forth, there will not stay a man with you this night: and that will be worse to you than all the evil that has happened to you from your youth until now. ^7

Then the king arose, and sat in the gate.  They told to all the people, saying, Behold, the king is sitting in the gate: and all the people came before the king.  Now Israel had fled every man to his tent. ^8

All the people were at strife throughout all the tribes of Israel, saying, The king delivered us out of the hand of our enemies, and he saved us out of the hand of the Philistines; and now he is fled out of the land from [[people/Absalom|Absalom]]. ^9

[[people/Absalom|Absalom]], whom we anointed over us, is dead in battle. Now therefore why don't you speak a word of bringing the king back? ^10

[[people/David|King David]] sent to [[people/Zadok|Zadok]] and to [[people/Abiathar|Abiathar]] the priests, saying, Speak to the elders of Judah, saying, Why are you the last to bring the king back to his house? seeing the speech of all Israel is come to the king, [to bring him] to his house. ^11

You are my brothers, you are my bone and my flesh: why then are you the last to bring back the king? ^12

Say you to [[people/Amasa|Amasa]], Aren't you my bone and my flesh? [[people/YHVH|God]] do so to me, and more also, if you aren't captain of the army before me continually in the room of [[people/Joab|Joab]]. ^13

He bowed the heart of all the men of Judah, even as [the heart of] one man; so that they sent to the king, [saying], Return you, and all your servants. ^14

So the king returned, and came to the Jordan.  Judah came to Gilgal, to go to meet the king, to bring the king over the Jordan. ^15

[[people/Shimei_2|Shimei]] the son of [[people/Gera_3|Gera]], the Benjamite, who was of Bahurim, hurried and came down with the men of Judah to meet king David. ^16

There were a thousand men of Benjamin with him, and [[people/Ziba|Ziba]] the servant of the house of [[people/Saul|Saul]], and his fifteen sons and his twenty servants with him; and they went through the Jordan in the presence of the king. ^17

A ferry boat went to bring over the king's household, and to do what he thought good.  [[people/Shimei_2|Shimei]] the son of [[people/Gera_3|Gera]] fell down before the king, when he was come over the Jordan. ^18

He said to the king, Don't let my lord impute iniquity to me, neither do you remember that which your servant did perversely the day that my lord the king went out of Jerusalem, that the king should take it to his heart. ^19

For your servant does know that I have sinned:  therefore, behold, I am come this day the first of all the house of Joseph to go down to meet my lord the king. ^20

But [[people/Abishai|Abishai]] the son of [[people/Zeruiah|Zeruiah]] answered, Shall [[people/Shimei_2|Shimei]] not be put to death for this, because he cursed Yahweh's anointed? ^21

[[people/David|David]] said, What have I to do with you, you sons of [[people/Zeruiah|Zeruiah]], that you should this day be adversaries to me? shall there any man be put to death this day in Israel? for don't I know that I am this day king over Israel? ^22

The king said to [[people/Shimei_2|Shimei]], You shall not die.  The king swore to him. ^23

[[people/Mephibosheth|Mephibosheth]] the son of [[people/Saul|Saul]] came down to meet the king; and he had neither dressed his feet, nor trimmed his beard, nor washed his clothes, from the day the king departed until the day he came home in peace. ^24

It happened, when he was come to Jerusalem to meet the king, that the king said to him, Why didn't you go with me, [[people/Mephibosheth|Mephibosheth]]? ^25

He answered, My lord, O king, my servant deceived me: for your servant said, I will saddle me a donkey, that I may ride thereon, and go with the king; because your servant is lame. ^26

He has slandered your servant to my lord the king; but my lord the king is as an angel of God:  do therefore what is good in your eyes. ^27

For all my father's house were but dead men before my lord the king; yet you set your servant among those who ate at your own table. What right therefore have I yet that I should cry any more to the king? ^28

The king said to him, Why speak you any more of your matters? I say, You and [[people/Ziba|Ziba]] divide the land. ^29

[[people/Mephibosheth|Mephibosheth]] said to the king, yes, let him take all, because my lord the king is come in peace to his own house. ^30

[[people/Barzillai|Barzillai]] the Gileadite came down from Rogelim; and he went over the Jordan with the king, to conduct him over the Jordan. ^31

Now [[people/Barzillai|Barzillai]] was a very aged man, even eighty years old: and he had provided the king with sustenance while he lay at Mahanaim; for he was a very great man. ^32

The king said to [[people/Barzillai|Barzillai]], Come you over with me, and I will sustain you with me in Jerusalem. ^33

[[people/Barzillai|Barzillai]] said to the king, How many are the days of the years of my life, that I should go up with the king to Jerusalem? ^34

I am this day eighty years old:  can I discern between good and bad? can your servant taste what I eat or what I drink? can I hear any more the voice of singing men and singing women? why then should your servant be yet a burden to my lord the king? ^35

Your servant would but just go over the Jordan with the king: and why should the king recompense it me with such a reward? ^36

Please let your servant turn back again, that I may die in my own city, by the grave of my father and my mother. But behold, your servant [[people/Chimham|Chimham]]; let him go over with my lord the king; and do to him what shall seem good to you. ^37

The king answered, [[people/Chimham|Chimham]] shall go over with me, and I will do to him that which shall seem good to you: and whatever you shall require of me, that will I do for you. ^38

All the people went over the Jordan, and the king went over: and the king kissed [[people/Barzillai|Barzillai]], and blessed him; and he returned to his own place. ^39

So the king went over to Gilgal, and [[people/Chimham|Chimham]] went over with him: and all the people of Judah brought the king over, and also half the people of Israel. ^40

Behold, all the men of Israel came to the king, and said to the king, Why have our brothers the men of Judah stolen you away, and brought the king, and his household, over the Jordan, and all [[people/David|David]]'s men with him? ^41

All the men of Judah answered the men of Israel, Because the king is a close relative to us:  why then are you angry for this matter? have we eaten at all at the king's cost? or has he given us any gift? ^42

The men of Israel answered the men of Judah, and said, We have ten parts in the king, and we have also more [right] in [[people/David|David]] than you:  why then did you despise us, that our advice should not be first had in bringing back our king? The words of the men of Judah were fiercer than the words of the men of Israel. ^43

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