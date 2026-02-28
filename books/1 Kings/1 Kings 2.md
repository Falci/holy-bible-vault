---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 2
verses: 46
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
## Chapter 2
Now the days of [[people/David|David]] drew near that he should die; and he charged [[people/Solomon|Solomon]] his son, saying, ^1

I am going the way of all the earth:  be you strong therefore, and show yourself a man; ^2

and keep the charge of Yahweh your God, to walk in his ways, to keep his statutes, [and] his commandments, and his ordinances, and his testimonies, according to that which is written in the law of [[people/Moses|Moses]], that you may prosper in all that you do, and wherever you turn yourself. ^3

That Yahweh may establish his word which he spoke concerning me, saying, If your children take heed to their way, to walk before me in truth with all their heart and with all their soul, there shall not fail you (said he) a man on the throne of Israel. ^4

Moreover you know also what [[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]] did to me, even what he did to the two captains of the armies of Israel, to [[people/Abner|Abner]] the son of [[people/Ner|Ner]], and to [[people/Amasa|Amasa]] the son of [[people/Ithra|Jether]], whom he killed, and shed the blood of war in peace, and put the blood of war on his sash that was about his waist, and in his shoes that were on his feet. ^5

Do therefore according to your wisdom, and don't let his gray head go down to Sheol in peace. ^6

But show kindness to the sons of [[people/Barzillai|Barzillai]] the Gileadite, and let them be of those who eat at your table; for so they came to me when I fled from [[people/Absalom|Absalom]] your brother. ^7

Behold, there is with you [[people/Shimei_2|Shimei]] the son of [[people/Gera_3|Gera]], the Benjamite, of Bahurim, who cursed me with a grievous curse in the day when I went to Mahanaim; but he came down to meet me at the Jordan, and I swore to him by Yahweh, saying, I will not put you to death with the sword. ^8

Now therefore don't hold him guiltless, for you are a wise man; and you will know what you ought to do to him, and you shall bring his gray head down to Sheol with blood. ^9

[[people/David|David]] slept with his fathers, and was buried in the city of David. ^10

The days that [[people/David|David]] reigned over Israel were forty years; seven years reigned he in Hebron, and thirty-three years reigned he in Jerusalem. ^11

[[people/Solomon|Solomon]] sat on the throne of [[people/David|David]] his father; and his kingdom was established greatly. ^12

Then [[people/Adonijah|Adonijah]] the son of [[people/Haggith|Haggith]] came to [[people/Bathsheba|Bathsheba]] the mother of [[people/Solomon|Solomon]].  She said, Come you peaceably? He said, Peaceably. ^13

He said moreover, I have somewhat to tell you. She said, Say on. ^14

He said, You know that the kingdom was mine, and that all Israel set their faces on me, that I should reign: however the kingdom is turned about, and is become my brother's; for it was his from Yahweh. ^15

Now I ask one petition of you; don't deny me.  She said to him, Say on. ^16

He said, "Please speak to [[people/Solomon|Solomon]] the king (for he will not tell you 'no'), that he give me [[people/Abishag|Abishag]] the Shunammite as wife." ^17

[[people/Bathsheba|Bathsheba]] said, Well; I will speak for you to the king. ^18

[[people/Bathsheba|Bathsheba]] therefore went to king Solomon, to speak to him for [[people/Adonijah|Adonijah]].  The king rose up to meet her, and bowed himself to her, and sat down on his throne, and caused a throne to be set for the king's mother; and she sat on his right hand. ^19

Then she said, I ask one small petition of you; don't deny me. The king said to her, Ask on, my mother; for I will not deny you. ^20

She said, Let [[people/Abishag|Abishag]] the Shunammite be given to [[people/Adonijah|Adonijah]] your brother as wife. ^21

[[people/Solomon|King Solomon]] answered his mother, Why do you ask [[people/Abishag|Abishag]] the Shunammite for [[people/Adonijah|Adonijah]]? ask for him the kingdom also; for he is my elder brother; even for him, and for [[people/Abiathar|Abiathar]] the priest, and for [[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]]. ^22

Then king Solomon swore by Yahweh, saying, [[people/YHVH|God]] do so to me, and more also, if [[people/Adonijah|Adonijah]] has not spoken this word against his own life. ^23

Now therefore as Yahweh lives, who has established me, and set me on the throne of [[people/David|David]] my father, and who has made me a house, as he promised, surely [[people/Adonijah|Adonijah]] shall be put to death this day. ^24

[[people/Solomon|King Solomon]] sent by [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]]; and he fell on him, so that he died. ^25

To [[people/Abiathar|Abiathar]] the priest said the king, Get you to Anathoth, to your own fields; for you are worthy of death: but I will not at this time put you to death, because you bear the ark of the Lord Yahweh before [[people/David|David]] my father, and because you were afflicted in all in which my father was afflicted. ^26

So [[people/Solomon|Solomon]] thrust out [[people/Abiathar|Abiathar]] from being priest to Yahweh, that he might fulfill the word of Yahweh, which he spoke concerning the house of [[people/Eli|Eli]] in Shiloh. ^27

The news came to [[people/Joab|Joab]]; for Joab had turned after [[people/Adonijah|Adonijah]], though he didn't turn after [[people/Absalom|Absalom]].  Joab fled to the Tent of Yahweh, and caught hold on the horns of the altar. ^28

It was told king Solomon, [[people/Joab|Joab]] is fled to the Tent of Yahweh, and behold, he is by the altar.  Then Solomon sent [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]], saying, Go, fall on him. ^29

[[people/Benaiah|Benaiah]] came to the Tent of Yahweh, and said to him, Thus says the king, Come forth.  He said, No; but I will die here. Benaiah brought the king word again, saying, Thus said [[people/Joab|Joab]], and thus he answered me. ^30

The king said to him, Do as he has said, and fall on him, and bury him; that you may take away the blood, which [[people/Joab|Joab]] shed without cause, from me and from my father's house. ^31

Yahweh will return his blood on his own head, because he fell on two men more righteous and better than he, and killed them with the sword, and my father [[people/David|David]] didn't know it, [to wit], [[people/Abner|Abner]] the son of [[people/Ner|Ner]], captain of the army of Israel, and [[people/Amasa|Amasa]] the son of [[people/Ithra|Jether]], captain of the army of Judah. ^32

So shall their blood return on the head of [[people/Joab|Joab]], and on the head of his seed forever:  but to [[people/David|David]], and to his seed, and to his house, and to his throne, shall there be peace for ever from Yahweh. ^33

Then [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]] went up, and fell on him, and killed him; and he was buried in his own house in the wilderness. ^34

The king put [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]] in his room over the army; and [[people/Zadok|Zadok]] the priest did the king put in the room of [[people/Abiathar|Abiathar]]. ^35

The king sent and called for [[people/Shimei_2|Shimei]], and said to him, Build yourself a house in Jerusalem, and dwell there, and don't go forth from there any where. ^36

For on the day you go out, and pass over the brook Kidron, know you for certain that you shall surely die: your blood shall be on your own head. ^37

[[people/Shimei_2|Shimei]] said to the king, The saying is good: as my lord the king has said, so will your servant do. Shimei lived in Jerusalem many days. ^38

It happened at the end of three years, that two of the servants of [[people/Shimei_2|Shimei]] ran away to [[people/Achish|Achish]], son of [[people/Maoch|Maacah]], king of Gath. They told Shimei, saying, Behold, your servants are in Gath. ^39

[[people/Shimei_2|Shimei]] arose, and saddled his donkey, and went to Gath to [[people/Achish|Achish]], to seek his servants; and Shimei went, and brought his servants from Gath. ^40

It was told [[people/Solomon|Solomon]] that [[people/Shimei_2|Shimei]] had gone from Jerusalem to Gath, and was come again. ^41

The king sent and called for [[people/Shimei_2|Shimei]], and said to him, Didn't I adjure you by Yahweh, and protest to you, saying, Know for certain, that on the day you go out, and walk abroad any where, you shall surely die? and you said to me, The saying that I have heard is good. ^42

Why then have you not kept the oath of Yahweh, and the commandment that I have charged you with? ^43

The king said moreover to [[people/Shimei_2|Shimei]], You know all the wickedness which your heart is privy to, that you did to [[people/David|David]] my father: therefore Yahweh shall return your wickedness on your own head. ^44

But king Solomon shall be blessed, and the throne of [[people/David|David]] shall be established before Yahweh forever. ^45

So the king commanded [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]]; and he went out, and fell on him, so that he died. The kingdom was established in the hand of [[people/Solomon|Solomon]]. ^46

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