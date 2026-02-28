---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 15
verses: 37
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
## Chapter 15
It happened after this, that [[people/Absalom|Absalom]] prepared him a chariot and horses, and fifty men to run before him. ^1

[[people/Absalom|Absalom]] rose up early, and stood beside the way of the gate: and it was so, that when any man had a suit which should come to the king for judgment, then Absalom called to him, and said, Of what city are you?  He said, Your servant is of one of the tribes of Israel. ^2

[[people/Absalom|Absalom]] said to him, Behold, your matters are good and right; but there is no man deputized of the king to hear you. ^3

[[people/Absalom|Absalom]] said moreover, Oh that I were made judge in the land, that every man who has any suit or cause might come to me, and I would do him justice! ^4

It was so, that when any man came near to do him obeisance, he put forth his hand, and took hold of him, and kissed him. ^5

In this manner [[people/Absalom|Absalom]] did to all Israel who came to the king for judgment:  so Absalom stole the hearts of the men of Israel. ^6

It happened at the end of forty years, that [[people/Absalom|Absalom]] said to the king, please let me go and pay my vow, which I have vowed to Yahweh, in Hebron. ^7

For your servant vowed a vow while I abode at Geshur in Syria, saying, If Yahweh shall indeed bring me again to Jerusalem, then I will serve Yahweh. ^8

The king said to him, Go in peace.  So he arose, and went to Hebron. ^9

But [[people/Absalom|Absalom]] sent spies throughout all the tribes of Israel, saying, As soon as you hear the sound of the trumpet, then you shall say, Absalom is king in Hebron. ^10

With [[people/Absalom|Absalom]] went two hundred men out of Jerusalem, who were invited, and went in their simplicity; and they didn't know anything. ^11

[[people/Absalom|Absalom]] sent for [[people/Ahithophel|Ahithophel]] the Gilonite, [[people/David|David]]'s counselor, from his city, even from Giloh, while he was offering the sacrifices.  The conspiracy was strong; for the people increased continually with Absalom. ^12

There came a messenger to [[people/David|David]], saying, The hearts of the men of Israel are after [[people/Absalom|Absalom]]. ^13

[[people/David|David]] said to all his servants who were with him at Jerusalem, Arise, and let us flee; for else none of us shall escape from [[people/Absalom|Absalom]]: make speed to depart, lest he overtake us quickly, and bring down evil on us, and strike the city with the edge of the sword. ^14

The king's servants said to the king, Behold, your servants are ready to do whatever my lord the king shall choose. ^15

The king went forth, and all his household after him. The king left ten women, who were concubines, to keep the house. ^16

The king went forth, and all the people after him; and they stayed in Beth Merhak. ^17

All his servants passed on beside him; and all the Cherethites, and all the Pelethites, and all the Gittites, six hundred men who came after him from Gath, passed on before the king. ^18

Then said the king to [[people/Ittai|Ittai]] the Gittite, Why go you also with us? return, and abide with the king:  for you are a foreigner, and also an exile; [return] to your own place. ^19

Whereas you came but yesterday, should I this day make you go up and down with us, seeing I go where I may? return you, and take back your brothers; mercy and truth be with you. ^20

[[people/Ittai|Ittai]] answered the king, and said, As Yahweh lives, and as my lord the king lives, surely in what place my lord the king shall be, whether for death or for life, even there also will your servant be. ^21

[[people/David|David]] said to [[people/Ittai|Ittai]], Go and pass over.  Ittai the Gittite passed over, and all his men, and all the little ones who were with him. ^22

All the country wept with a loud voice, and all the people passed over:  the king also himself passed over the brook Kidron, and all the people passed over, toward the way of the wilderness. ^23

Behold, [[people/Zadok|Zadok]] also [came], and all the Levites with him, bearing the ark of the covenant of [[people/YHVH|God]]; and they set down the ark of God; and [[people/Abiathar|Abiathar]] went up, until all the people had done passing out of the city. ^24

The king said to [[people/Zadok|Zadok]], Carry back the ark of [[people/YHVH|God]] into the city: if I shall find favor in the eyes of Yahweh, he will bring me again, and show me both it, and his habitation: ^25

but if he say thus, I have no delight in you; behold, here am I, let him do to me as seems good to him. ^26

The king said also to [[people/Zadok|Zadok]] the priest, "Aren't you a seer? Return into the city in peace, and your two sons with you, [[people/Ahimaaz_2|Ahimaaz]] your son, and [[people/Jonathan_3|Jonathan]] the son of [[people/Abiathar|Abiathar]]. ^27

Behold, I will stay at the fords of the wilderness, until word comes from you to inform me." ^28

[[people/Zadok|Zadok]] therefore and [[people/Abiathar|Abiathar]] carried the ark of [[people/YHVH|God]] again to Jerusalem:  and they abode there. ^29

[[people/David|David]] went up by the ascent of the [Mount of] Olives, and wept as he went up; and he had his head covered, and went barefoot: and all the people who were with him covered every man his head, and they went up, weeping as they went up. ^30

One told [[people/David|David]], saying, [[people/Ahithophel|Ahithophel]] is among the conspirators with [[people/Absalom|Absalom]].  David said, Yahweh, please turn the counsel of Ahithophel into foolishness. ^31

It happened that when [[people/David|David]] had come to the top [of the ascent], where [[people/YHVH|God]] was worshiped, behold, [[people/Hushai|Hushai]] the Archite came to meet him with his coat torn, and earth on his head. ^32

[[people/David|David]] said to him, If you pass on with me, then you will be a burden to me: ^33

but if you return to the city, and tell [[people/Absalom|Absalom]], I will be your servant, O king; as I have been your father's servant in time past, so will I now be your servant; then will you defeat for me the counsel of [[people/Ahithophel|Ahithophel]]. ^34

Don't you have [[people/Zadok|Zadok]] and [[people/Abiathar|Abiathar]] the priests there with you? therefore it shall be, that whatever thing you shall hear out of the king's house, you shall tell it to Zadok and Abiathar the priests. ^35

Behold, they have there with them their two sons, [[people/Ahimaaz_2|Ahimaaz]], [[people/Zadok|Zadok]]'s son, and [[people/Jonathan_3|Jonathan]], [[people/Abiathar|Abiathar]]'s son; and by them you shall send to me everything that you shall hear. ^36

So [[people/Hushai|Hushai]], [[people/David|David]]'s friend, came into the city; and [[people/Absalom|Absalom]] came into Jerusalem. ^37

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