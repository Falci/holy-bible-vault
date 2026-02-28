---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 14
verses: 33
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
## Chapter 14
Now [[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]] perceived that the king's heart was toward [[people/Absalom|Absalom]]. ^1

[[people/Joab|Joab]] sent to Tekoa, and fetched there a wise woman, and said to her, please act like a mourner, and put on mourning clothing, Please, and don't anoint yourself with oil, but be as a woman who has a long time mourned for the dead: ^2

and go in to the king, and speak on this manner to him. So [[people/Joab|Joab]] put the words in her mouth. ^3

When the woman of Tekoa spoke to the king, she fell on her face to the ground, and did obeisance, and said, Help, O king. ^4

The king said to her, What ails you?  She answered, Of a truth I am a widow, and my husband is dead. ^5

Your handmaid had two sons, and they two strove together in the field, and there was none to part them, but the one struck the other, and killed him. ^6

Behold, the whole family is risen against your handmaid, and they say, Deliver him who struck his brother, that we may kill him for the life of his brother whom he killed, and so destroy the heir also.  Thus will they quench my coal which is left, and will leave to my husband neither name nor remainder on the surface of the earth. ^7

The king said to the woman, Go to your house, and I will give charge concerning you. ^8

The woman of Tekoa said to the king, My lord, O king, the iniquity be on me, and on my father's house; and the king and his throne be guiltless. ^9

The king said, Whoever says anything to you, bring him to me, and he shall not touch you any more. ^10

Then said she, Please let the king remember Yahweh your God, that the avenger of blood destroy not any more, lest they destroy my son.  He said, As Yahweh lives, there shall not one hair of your son fall to the earth. ^11

Then the woman said, Please let your handmaid speak a word to my lord the king.  He said, Say on. ^12

The woman said, Why then have you devised such a thing against the people of [[people/YHVH|God]]? for in speaking this word the king is as one who is guilty, in that the king does not bring home again his banished one. ^13

For we must needs die, and are as water split on the ground, which can't be gathered up again; neither does [[people/YHVH|God]] take away life, but devises means, that he who is banished not be an outcast from him. ^14

Now therefore seeing that I have come to speak this word to my lord the king, it is because the people have made me afraid: and your handmaid said, I will now speak to the king; it may be that the king will perform the request of his servant. ^15

For the king will hear, to deliver his servant out of the hand of the man who would destroy me and my son together out of the inheritance of [[people/YHVH|God]]. ^16

Then your handmaid said, Please let the word of my lord the king be comfortable; for as an angel of God, so is my lord the king to discern good and bad:  and Yahweh your God be with you. ^17

Then the king answered the woman, Please don't hide anything from me that I shall ask you.  The woman said, Let my lord the king now speak. ^18

The king said, Is the hand of [[people/Joab|Joab]] with you in all this? The woman answered, As your soul lives, my lord the king, none can turn to the right hand or to the left from anything that my lord the king has spoken; for your servant Joab, he bade me, and he put all these words in the mouth of your handmaid; ^19

to change the face of the matter has your servant [[people/Joab|Joab]] done this thing:  and my lord is wise, according to the wisdom of an angel of God, to know all things that are in the earth. ^20

The king said to [[people/Joab|Joab]], Behold now, I have done this thing: go therefore, bring the young man [[people/Absalom|Absalom]] back. ^21

[[people/Joab|Joab]] fell to the ground on his face, and did obeisance, and blessed the king:  and Joab said, Today your servant knows that I have found favor in your sight, my lord, king, in that the king has performed the request of his servant. ^22

So [[people/Joab|Joab]] arose and went to Geshur, and brought [[people/Absalom|Absalom]] to Jerusalem. ^23

The king said, Let him turn to his own house, but let him not see my face.  So [[people/Absalom|Absalom]] turned to his own house, and didn't see the king's face. ^24

Now in all Israel there was none to be so much praised as [[people/Absalom|Absalom]] for his beauty:  from the sole of his foot even to the crown of his head there was no blemish in him. ^25

When he cut the hair of his head (now it was at every year's end that he cut it; because it was heavy on him, therefore he cut it); he weighed the hair of his head at two hundred shekels, after the king's weight. ^26

To [[people/Absalom|Absalom]] there were born three sons, and one daughter, whose name was [[people/Tamar_3|Tamar]]:  she was a woman of a beautiful face. ^27

[[people/Absalom|Absalom]] lived two full years in Jerusalem; and he didn't see the king's face. ^28

Then [[people/Absalom|Absalom]] sent for [[people/Joab|Joab]], to send him to the king; but he would not come to him:  and he sent again a second time, but he would not come. ^29

Therefore he said to his servants, Behold, [[people/Joab|Joab]]'s field is near mine, and he has barley there; go and set it on fire. [[people/Absalom|Absalom]]'s servants set the field on fire. ^30

Then [[people/Joab|Joab]] arose, and came to [[people/Absalom|Absalom]] to his house, and said to him, Why have your servants set my field on fire? ^31

[[people/Absalom|Absalom]] answered Joab, Behold, I sent to you, saying, Come here, that I may send you to the king, to say, Why am I come from Geshur? it were better for me to be there still. Now therefore let me see the king's face; and if there be iniquity in me, let him kill me. ^32

So [[people/Joab|Joab]] came to the king, and told him; and when he had called for [[people/Absalom|Absalom]], he came to the king, and bowed himself on his face to the ground before the king:  and the king kissed Absalom. ^33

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