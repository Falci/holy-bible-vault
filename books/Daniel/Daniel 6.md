---
type: chapter
book: Daniel 
book_id: 27 
chapter: 6
verses: 28
---
# Daniel 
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
## Chapter 6
It pleased [[people/Darius|Darius]] to set over the kingdom one hundred twenty satraps, who should be throughout the whole kingdom; ^1

and over them three presidents, of whom [[people/Daniel_2|Daniel]] was one; that these satraps might give account to them, and that the king should have no damage. ^2

Then this [[people/Daniel_2|Daniel]] was distinguished above the presidents and the satraps, because an excellent spirit was in him; and the king thought to set him over the whole realm. ^3

Then the presidents and the satraps sought to find occasion against [[people/Daniel_2|Daniel]] as touching the kingdom; but they could find no occasion nor fault, because he was faithful, neither was there any error or fault found in him. ^4

Then said these men, We shall not find any occasion against this [[people/Daniel_2|Daniel]], except we find it against him concerning the law of his [[people/YHVH|God]]. ^5

Then these presidents and satraps assembled together to the king, and said thus to him, [[people/Darius|King Darius]], live forever. ^6

All the presidents of the kingdom, the deputies and the satraps, the counselors and the governors, have consulted together to establish a royal statute, and to make a strong interdict, that whoever shall ask a petition of any god or man for thirty days, save of you, O king, he shall be cast into the den of lions. ^7

Now, O king, establish the interdict, and sign the writing, that it not be changed, according to the law of the Medes and Persians, which doesn't alter. ^8

Therefore king Darius signed the writing and the interdict. ^9

When [[people/Daniel_2|Daniel]] knew that the writing was signed, he went into his house (now his windows were open in his chamber toward Jerusalem) and he kneeled on his knees three times a day, and prayed, and gave thanks before his [[people/YHVH|God]], as he did before. ^10

Then these men assembled together, and found [[people/Daniel_2|Daniel]] making petition and supplication before his [[people/YHVH|God]]. ^11

Then they came near, and spoke before the king concerning the king's interdict:  Haven't you signed an interdict, that every man who shall make petition to any god or man within thirty days, save to you, O king, shall be cast into the den of lions? The king answered, The thing is true, according to the law of the Medes and Persians, which doesn't alter. ^12

Then answered they and said before the king, That [[people/Daniel_2|Daniel]], who is of the children of the captivity of Judah, doesn't regard you, O king, nor the interdict that you have signed, but makes his petition three times a day. ^13

Then the king, when he heard these words, was sore displeased, and set his heart on [[people/Daniel_2|Daniel]] to deliver him; and he labored until the going down of the sun to rescue him. ^14

Then these men assembled together to the king, and said to the king, Know, O king, that it is a law of the Medes and Persians, that no interdict nor statute which the king establishes may be changed. ^15

Then the king commanded, and they brought [[people/Daniel_2|Daniel]], and cast him into the den of lions.  [Now] the king spoke and said to Daniel, Your [[people/YHVH|God]] whom you serve continually, he will deliver you. ^16

A stone was brought, and laid on the mouth of the den; and the king sealed it with his own signet, and with the signet of his lords; that nothing might be changed concerning [[people/Daniel_2|Daniel]]. ^17

Then the king went to his palace, and passed the night fasting; neither were instruments of music brought before him: and his sleep fled from him. ^18

Then the king arose very early in the morning, and went in haste to the den of lions. ^19

When he came near to the den to [[people/Daniel_2|Daniel]], he cried with a lamentable voice; the king spoke and said to Daniel, Daniel, [[people/Daniel_2|servant of the living God]], is your [[people/YHVH|God]], whom you serve continually, able to deliver you from the lions? ^20

Then said [[people/Daniel_2|Daniel]] to the king, O king, live forever. ^21

My [[people/YHVH|God]] has sent his angel, and has shut the lions' mouths, and they have not hurt me; because as before him innocence was found in me; and also before you, O king, have I done no hurt. ^22

Then was the king exceeding glad, and commanded that they should take [[people/Daniel_2|Daniel]] up out of the den.  So Daniel was taken up out of the den, and no manner of hurt was found on him, because he had trusted in his [[people/YHVH|God]]. ^23

The king commanded, and they brought those men who had accused [[people/Daniel_2|Daniel]], and they cast them into the den of lions, them, their children, and their wives; and the lions had the mastery of them, and broke all their bones in pieces, before they came to the bottom of the den. ^24

Then king [[people/Darius|Darius]] wrote to all the peoples, nations, and languages, who dwell in all the earth:  Peace be multiplied to you. ^25

I make a decree, that in all the dominion of my kingdom men tremble and fear before the [[people/YHVH|God of Daniel]]; for he is the living God, and steadfast forever, His kingdom that which shall not be destroyed; and his dominion shall be even to the end. ^26

He delivers and rescues, and he works signs and wonders in heaven and in earth, who has delivered [[people/Daniel_2|Daniel]] from the power of the lions. ^27

So this [[people/Daniel_2|Daniel]] prospered in the reign of [[people/Darius|Darius]], and in the reign of [[people/Cyrus|Cyrus]] the Persian. ^28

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