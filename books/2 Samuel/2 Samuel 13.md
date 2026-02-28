---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 13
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
## Chapter 13
It happened after this, that [[people/Absalom|Absalom]] the son of [[people/David|David]] had a beautiful sister, whose name was [[people/Tamar_2|Tamar]]; and [[people/Amnon|Amnon]] the son of David loved her. ^1

[[people/Amnon|Amnon]] was so vexed that he fell sick because of his sister [[people/Tamar_2|Tamar]]; for she was a virgin; and it seemed hard to Amnon to do anything to her. ^2

But [[people/Amnon|Amnon]] had a friend, whose name was [[people/Jonadab|Jonadab]], the son of [[people/Shammah_2|Shimeah]], [[people/David|David]]'s brother; and Jonadab was a very subtle man. ^3

He said to him, Why, son of the king, are you thus lean from day to day?  Won't you tell me?  [[people/Amnon|Amnon]] said to him, I love [[people/Tamar_2|Tamar]], my brother [[people/Absalom|Absalom]]'s sister. ^4

[[people/Jonadab|Jonadab]] said to him, Lay you down on your bed, and feign yourself sick:  and when your father comes to see you, tell him, Please let my sister [[people/Tamar_2|Tamar]] come and give me bread to eat, and dress the food in my sight, that I may see it, and eat it from her hand. ^5

So [[people/Amnon|Amnon]] lay down, and feigned himself sick:  and when the king was come to see him, Amnon said to the king, Please let her sister [[people/Tamar_2|Tamar]] come, and make me a couple of cakes in my sight, that I may eat from her hand. ^6

Then [[people/David|David]] sent home to [[people/Tamar_2|Tamar]], saying, Go now to your brother [[people/Amnon|Amnon]]'s house, and dress him food. ^7

So [[people/Tamar_2|Tamar]] went to her brother [[people/Amnon|Amnon]]'s house; and he was laid down. She took dough, and kneaded it, and made cakes in his sight, and did bake the cakes. ^8

She took the pan, and poured them out before him; but he refused to eat.  [[people/Amnon|Amnon]] said, Have out all men from me. They went out every man from him. ^9

[[people/Amnon|Amnon]] said to [[people/Tamar_2|Tamar]], Bring the food into the chamber, that I may eat from your hand.  Tamar took the cakes which she had made, and brought them into the chamber to Amnon her brother. ^10

When she had brought them near to him to eat, he took hold of her, and said to her, Come, lie with me, my sister. ^11

She answered him, No, my brother, do not force me; for no such thing ought to be done in Israel.  Don't you do this folly. ^12

I, where shall I carry my shame? and as for you, you will be as one of the fools in Israel.  Now therefore, please speak to the king; for he will not withhold me from you. ^13

However he would not listen to her voice; but being stronger than she, he forced her, and lay with her. ^14

Then [[people/Amnon|Amnon]] hated her with exceeding great hatred; for the hatred with which he hated her was greater than the love with which he had loved her.  Amnon said to her, Arise, be gone. ^15

She said to him, Not so, because this great wrong in putting me forth is [worse] than the other that you did to me. But he would not listen to her. ^16

Then he called his servant who ministered to him, and said, Put now this woman out from me, and bolt the door after her. ^17

She had a garment of various colors on her; for with such robes were the king's daughters who were virgins dressed. Then his servant brought her out, and bolted the door after her. ^18

[[people/Tamar_2|Tamar]] put ashes on her head, and tore her garment of various colors that was on her; and she laid her hand on her head, and went her way, crying aloud as she went. ^19

[[people/Absalom|Absalom]] her brother said to her, Has [[people/Amnon|Amnon]] your brother been with you? but now hold your peace, my sister: he is your brother; don't take this thing to heart. So [[people/Tamar_2|Tamar]] remained desolate in her brother Absalom's house. ^20

But when king David heard of all these things, he was very angry. ^21

[[people/Absalom|Absalom]] spoke to [[people/Amnon|Amnon]] neither good nor bad; for Absalom hated Amnon, because he had forced his sister [[people/Tamar_2|Tamar]]. ^22

It happened after two full years, that [[people/Absalom|Absalom]] had sheepshearers in Baal Hazor, which is beside Ephraim: and Absalom invited all the king's sons. ^23

[[people/Absalom|Absalom]] came to the king, and said, See now, your servant has sheepshearers; let the king, I pray you, and his servants go with your servant. ^24

The king said to [[people/Absalom|Absalom]], No, my son, let us not all go, lest we be burdensome to you.  He pressed him: however he would not go, but blessed him. ^25

Then said [[people/Absalom|Absalom]], If not, please let my brother [[people/Amnon|Amnon]] go with us. The king said to him, Why should he go with you? ^26

But [[people/Absalom|Absalom]] pressed him, and he let [[people/Amnon|Amnon]] and all the king's sons go with him. ^27

[[people/Absalom|Absalom]] commanded his servants, saying, Mark you now, when [[people/Amnon|Amnon]]'s heart is merry with wine; and when I tell you, Smite Amnon, then kill him; don't be afraid; haven't I commanded you? be courageous, and be valiant. ^28

The servants of [[people/Absalom|Absalom]] did to [[people/Amnon|Amnon]] as Absalom had commanded. Then all the king's sons arose, and every man got him up on his mule, and fled. ^29

It happened, while they were in the way, that the news came to [[people/David|David]], saying, [[people/Absalom|Absalom]] has slain all the king's sons, and there is not one of them left. ^30

Then the king arose, and tore his garments, and lay on the earth; and all his servants stood by with their clothes torn. ^31

[[people/Jonadab|Jonadab]], the son of [[people/Shammah_2|Shimeah]], [[people/David|David]]'s brother, answered, Don't let my lord suppose that they have killed all the young men the king's sons; for [[people/Amnon|Amnon]] only is dead; for by the appointment of [[people/Absalom|Absalom]] this has been determined from the day that he forced his sister [[people/Tamar_2|Tamar]]. ^32

Now therefore don't let my lord the king take the thing to his heart, to think that all the king's sons are dead; for [[people/Amnon|Amnon]] only is dead. ^33

But [[people/Absalom|Absalom]] fled.  The young man who kept the watch lifted up his eyes, and looked, and behold, many people were coming by way of the hillside behind him. ^34

[[people/Jonadab|Jonadab]] said to the king, Behold, the king's sons are come: as your servant said, so it is. ^35

It happened, as soon as he had made an end of speaking, that behold, the king's sons came, and lifted up their voice, and wept: and the king also and all his servants wept very sore. ^36

But [[people/Absalom|Absalom]] fled, and went to [[people/Talmai_2|Talmai]] the son of Ammihur, king of Geshur.  [David] mourned for his son every day. ^37

So [[people/Absalom|Absalom]] fled, and went to Geshur, and was there three years. ^38

[the soul of] king David longed to go forth to [[people/Absalom|Absalom]]: for he was comforted concerning [[people/Amnon|Amnon]], seeing he was dead. ^39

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