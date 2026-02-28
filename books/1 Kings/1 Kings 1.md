---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 1
verses: 53
---
# 1 Kings 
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
Now king David was old and stricken in years; and they covered him with clothes, but he got no heat. ^1

Therefore his servants said to him, Let there be sought for my lord the king a young virgin:  and let her stand before the king, and cherish him; and let her lie in your bosom, that my lord the king may keep warm. ^2

So they sought for a beautiful young lady throughout all the borders of Israel, and found [[people/Abishag|Abishag]] the Shunammite, and brought her to the king. ^3

The young lady was very beautiful; and she cherished the king, and ministered to him; but the king didn't know her intimately. ^4

Then [[people/Adonijah|Adonijah]] the son of [[people/Haggith|Haggith]] exalted himself, saying, I will be king:  and he prepared him chariots and horsemen, and fifty men to run before him. ^5

His father had not displeased him at any time in saying, Why have you done so? and he was also a very goodly man; and he was born after [[people/Absalom|Absalom]]. ^6

He conferred with [[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]], and with [[people/Abiathar|Abiathar]] the priest:  and they following [[people/Adonijah|Adonijah]] helped him. ^7

But [[people/Zadok|Zadok]] the priest, and [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]], and [[people/Nathan_2|Nathan]] the prophet, and [[people/Shammah_2|Shimei]], and [[people/Rei|Rei]], and the mighty men who belonged to [[people/David|David]], were not with [[people/Adonijah|Adonijah]]. ^8

[[people/Adonijah|Adonijah]] killed sheep and oxen and fatlings by the stone of Zoheleth, which is beside En Rogel; and he called all his brothers, the king's sons, and all the men of Judah, the king's servants: ^9

but [[people/Nathan_2|Nathan]] the prophet, and [[people/Benaiah|Benaiah]], and the mighty men, and [[people/Solomon|Solomon]] his brother, he didn't call. ^10

Then [[people/Nathan_2|Nathan]] spoke to [[people/Bathsheba|Bathsheba]] the mother of [[people/Solomon|Solomon]], saying, Haven't you heard that [[people/Adonijah|Adonijah]] the son of [[people/Haggith|Haggith]] reigns, and [[people/David|David]] our lord doesn't know it? ^11

Now therefore come, please let me give you counsel, that you may save your own life, and the life of your son [[people/Solomon|Solomon]]. ^12

Go and get you in to king David, and tell him, Didn't you, my lord, king, swear to your handmaid, saying, Assuredly [[people/Solomon|Solomon]] your son shall reign after me, and he shall sit on my throne? why then does [[people/Adonijah|Adonijah]] reign? ^13

Behold, while you yet talk there with the king, I also will come in after you, and confirm your words. ^14

[[people/Bathsheba|Bathsheba]] went in to the king into the chamber:  and the king was very old; and [[people/Abishag|Abishag]] the Shunammite was ministering to the king. ^15

[[people/Bathsheba|Bathsheba]] bowed, and did obeisance to the king.  The king said, What would you? ^16

She said to him, My lord, you swore by Yahweh your God to your handmaid, [saying], Assuredly [[people/Solomon|Solomon]] your son shall reign after me, and he shall sit on my throne. ^17

Now, behold, [[people/Adonijah|Adonijah]] reigns; and you, my lord the king, don't know it: ^18

and he has slain oxen and fatlings and sheep in abundance, and has called all the sons of the king, and [[people/Abiathar|Abiathar]] the priest, and [[people/Joab|Joab]] the captain of the army; but he hasn't called [[people/Solomon|Solomon]] your servant. ^19

You, my lord the king, the eyes of all Israel are on you, that you should tell them who shall sit on the throne of my lord the king after him. ^20

Otherwise it will happen, when my lord the king shall sleep with his fathers, that I and my son [[people/Solomon|Solomon]] shall be counted offenders. ^21

Behold, while she yet talked with the king, [[people/Nathan_2|Nathan]] the prophet came in. ^22

They told the king, saying, Behold, [[people/Nathan_2|Nathan]] the prophet. When he was come in before the king, he bowed himself before the king with his face to the ground. ^23

[[people/Nathan_2|Nathan]] said, My lord, king, have you said, [[people/Adonijah|Adonijah]] shall reign after me, and he shall sit on my throne? ^24

For he is gone down this day, and has slain oxen and fatlings and sheep in abundance, and has called all the king's sons, and the captains of the army, and [[people/Abiathar|Abiathar]] the priest; and behold, they are eating and drinking before him, and say, [Long] live king Adonijah. ^25

But he hasn't called me, even me your servant, and [[people/Zadok|Zadok]] the priest, and [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]], and your servant [[people/Solomon|Solomon]]. ^26

Is this thing done by my lord the king, and you haven't shown to your servants who should sit on the throne of my lord the king after him? ^27

Then king David answered, Call to me [[people/Bathsheba|Bathsheba]]. She came into the king's presence, and stood before the king. ^28

The king swore, and said, As Yahweh lives, who has redeemed my soul out of all adversity, ^29

most certainly as I swore to you by Yahweh, the God of Israel, saying, Assuredly [[people/Solomon|Solomon]] your son shall reign after me, and he shall sit on my throne in my place; most certainly so will I do this day. ^30

Then Bathsheba bowed with her face to the earth, and did obeisance to the king, and said, Let my lord king David live forever. ^31

[[people/David|King David]] said, Call to me [[people/Zadok|Zadok]] the priest, and [[people/Nathan_2|Nathan]] the prophet, and [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]].  They came before the king. ^32

The king said to them, Take with you the servants of your lord, and cause [[people/Solomon|Solomon]] my son to ride on my own mule, and bring him down to Gihon: ^33

and let [[people/Zadok|Zadok]] the priest and [[people/Nathan_2|Nathan]] the prophet anoint him there king over Israel; and blow you the trumpet, and say, [Long] live king Solomon. ^34

Then you shall come up after him, and he shall come and sit on my throne; for he shall be king in my place; and I have appointed him to be prince over Israel and over Judah. ^35

[[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]] answered the king, and said, Amen:  Yahweh, the [[people/YHVH|God]] of my lord the king, say so [too]. ^36

As Yahweh has been with my lord the king, even so be he with [[people/Solomon|Solomon]], and make his throne greater than the throne of my lord king David. ^37

So [[people/Zadok|Zadok]] the priest, and [[people/Nathan_2|Nathan]] the prophet, and [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]], and the Cherethites and the Pelethites, went down, and caused [[people/Solomon|Solomon]] to ride on king David's mule, and brought him to Gihon. ^38

[[people/Zadok|Zadok]] the priest took the horn of oil out of the Tent, and anointed [[people/Solomon|Solomon]].  They blew the trumpet; and all the people said, [Long] live king Solomon. ^39

All the people came up after him, and the people piped with pipes, and rejoiced with great joy, so that the earth shook with the sound of them. ^40

[[people/Adonijah|Adonijah]] and all the guests who were with him heard it as they had made an end of eating.  When [[people/Joab|Joab]] heard the sound of the trumpet, he said, Why is this noise of the city being in an uproar? ^41

While he yet spoke, behold, [[people/Jonathan_3|Jonathan]] the son of [[people/Abiathar|Abiathar]] the priest came:  and [[people/Adonijah|Adonijah]] said, Come in; for you are a worthy man, and bring good news. ^42

[[people/Jonathan_3|Jonathan]] answered [[people/Adonijah|Adonijah]], Most certainly our lord king David has made [[people/Solomon|Solomon]] king: ^43

and the king has sent with him [[people/Zadok|Zadok]] the priest, and [[people/Nathan_2|Nathan]] the prophet, and [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]], and the Cherethites and the Pelethites; and they have caused him to ride on the king's mule; ^44

and [[people/Zadok|Zadok]] the priest and [[people/Nathan_2|Nathan]] the prophet have anointed him king in Gihon; and they are come up from there rejoicing, so that the city rang again.  This is the noise that you have heard. ^45

Also [[people/Solomon|Solomon]] sits on the throne of the kingdom. ^46

Moreover the king's servants came to bless our lord king David, saying, Your [[people/YHVH|God]] make the name of [[people/Solomon|Solomon]] better than your name, and make his throne greater than your throne: and the king bowed himself on the bed. ^47

Also thus said the king, Blessed be Yahweh, the God of Israel, who has given one to sit on my throne this day, my eyes even seeing it. ^48

All the guests of [[people/Adonijah|Adonijah]] were afraid, and rose up, and went every man his way. ^49

[[people/Adonijah|Adonijah]] feared because of [[people/Solomon|Solomon]]; and he arose, and went, and caught hold on the horns of the altar. ^50

It was told [[people/Solomon|Solomon]], saying, Behold, [[people/Adonijah|Adonijah]] fears king Solomon; for, behold, he has laid hold on the horns of the altar, saying, Let king Solomon swear to me first that he will not kill his servant with the sword. ^51

[[people/Solomon|Solomon]] said, If he shall show himself a worthy man, there shall not a hair of him fall to the earth; but if wickedness be found in him, he shall die. ^52

So king [[people/Solomon|Solomon]] sent, and they brought him down from the altar. He came and did obeisance to king Solomon; and Solomon said to him, Go to your house. ^53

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