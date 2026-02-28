---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 20
verses: 42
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
## Chapter 20
[[people/David|David]] fled from Naioth in Ramah, and came and said before [[people/Jonathan_2|Jonathan]], "What have I done?  What is my iniquity?" and "What is my sin before your father, that he seeks my life?" ^1

He said to him, "Far from it; you shall not die:  behold, my father does nothing either great or small, but that he discloses it to me; and why should my father hide this thing from me? It is not so." ^2

[[people/David|David]] swore moreover, and said, "Your father knows well that I have found favor in your eyes; and he says, 'Don't let [[people/Jonathan_2|Jonathan]] know this, lest he be grieved:' but truly as Yahweh lives, and as your soul lives, there is but a step between me and death." ^3

Then said [[people/Jonathan_2|Jonathan]] to [[people/David|David]], "Whatever your soul desires, I will even do it for you." ^4

[[people/David|David]] said to [[people/Jonathan_2|Jonathan]], "Behold, tomorrow is the new moon, and I should not fail to dine with the king; but let me go, that I may hide myself in the field to the third day at evening. ^5

If your father miss me at all, then say, '[[people/David|David]] earnestly asked leave of me that he might run to Bethlehem his city; for it is the yearly sacrifice there for all the family.' ^6

If he says, 'It is well;' your servant shall have peace: but if he be angry, then know that evil is determined by him. ^7

Therefore deal kindly with your servant; for you have brought your servant into a covenant of Yahweh with you: but if there be in me iniquity, kill me yourself; for why should you bring me to your father?" ^8

[[people/Jonathan_2|Jonathan]] said, "Far be it from you; for if I should at all know that evil were determined by my father to come on you, then wouldn't I tell you that?" ^9

Then said [[people/David|David]] to [[people/Jonathan_2|Jonathan]], "Who shall tell me if perchance your father answer you roughly?" ^10

[[people/Jonathan_2|Jonathan]] said to [[people/David|David]], "Come, and let us go out into the field." They both went out into the field. ^11

[[people/Jonathan_2|Jonathan]] said to [[people/David|David]], "Yahweh, the God of Israel, [be witness]: when I have sounded my father about this time tomorrow, [or] the third day, behold, if there be good toward David, shall I not then send to you, and disclose it to you? ^12

Yahweh do so to [[people/Jonathan_2|Jonathan]], and more also, should it please my father to do you evil, if I don't disclose it to you, and send you away, that you may go in peace:  and Yahweh be with you, as he has been with my father. ^13

You shall not only while yet I live show me the loving kindness of Yahweh, that I not die; ^14

but also you shall not cut off your kindness from my house forever; no, not when Yahweh has cut off the enemies of [[people/David|David]] everyone from the surface of the earth." ^15

So [[people/Jonathan_2|Jonathan]] made a covenant with the house of [[people/David|David]], [saying], Yahweh will require it at the hand of David's enemies. ^16

[[people/Jonathan_2|Jonathan]] caused [[people/David|David]] to swear again, for the love that he had to him; for he loved him as he loved his own soul. ^17

Then [[people/Jonathan_2|Jonathan]] said to him, Tomorrow is the new moon: and you will be missed, because your seat will be empty. ^18

When you have stayed three days, you shall go down quickly, and come to the place where you did hide yourself when the business was in hand, and shall remain by the stone Ezel. ^19

I will shoot three arrows on the side of it, as though I shot at a mark. ^20

Behold, I will send the boy, [saying], Go, find the arrows. If I tell the boy, Behold, the arrows are on this side of you; take them, and come; for there is peace to you and no hurt, as Yahweh lives. ^21

But if I say thus to the boy, Behold, the arrows are beyond you; go your way; for Yahweh has sent you away. ^22

As touching the matter which you and I have spoken of, behold, Yahweh is between you and me forever. ^23

So [[people/David|David]] hid himself in the field:  and when the new moon was come, the king sat him down to eat food. ^24

The king sat on his seat, as at other times, even on the seat by the wall; and [[people/Jonathan_2|Jonathan]] stood up, and [[people/Abner|Abner]] sat by [[people/Saul|Saul]]'s side: but [[people/David|David]]'s place was empty. ^25

Nevertheless [[people/Saul|Saul]] didn't say anything that day: for he thought, Something has happened to him.  He is not clean. Surely he is not clean. ^26

It happened on the next day after the new moon, [which was] the second [day], that [[people/David|David]]'s place was empty:  and [[people/Saul|Saul]] said to [[people/Jonathan_2|Jonathan]] his son, Why doesn't [[people/David|the son of Jesse]] come to meat, neither yesterday, nor today? ^27

[[people/Jonathan_2|Jonathan]] answered [[people/Saul|Saul]], [[people/David|David]] earnestly asked leave of me to go to Bethlehem: ^28

and he said, Please let me go, for our family has a sacrifice in the city; and my brother, he has commanded me [to be there]: and now, if I have found favor in your eyes, let me get away, I pray you, and see my brothers. Therefore he is not come to the king's table. ^29

Then [[people/Saul|Saul]]'s anger was kindled against [[people/Jonathan_2|Jonathan]], and he said to him, You son of a perverse rebellious woman, don't I know that you have chosen [[people/David|the son of Jesse]] to your own shame, and to the shame of your mother's nakedness? ^30

For as long as [[people/David|the son of Jesse]] lives on the earth, you shall not be established, nor your kingdom.  Therefore now send and bring him to me, for he shall surely die. ^31

[[people/Jonathan_2|Jonathan]] answered [[people/Saul|Saul]] his father, and said to him, "Why should he be put to death?  What has he done?" ^32

[[people/Saul|Saul]] cast his spear at him to strike him.  By this [[people/Jonathan_2|Jonathan]] knew that his father was determined to put [[people/David|David]] to death. ^33

So [[people/Jonathan_2|Jonathan]] arose from the table in fierce anger, and ate no food the second day of the month; for he was grieved for [[people/David|David]], because his father had done him shame. ^34

It happened in the morning, that [[people/Jonathan_2|Jonathan]] went out into the field at the time appointed with [[people/David|David]], and a little boy with him. ^35

He said to his boy, Run, find now the arrows which I shoot. As the boy ran, he shot an arrow beyond him. ^36

When the boy was come to the place of the arrow which [[people/Jonathan_2|Jonathan]] had shot, Jonathan cried after the boy, and said, Isn't the arrow beyond you? ^37

[[people/Jonathan_2|Jonathan]] cried after the boy, Go fast!  Hurry!  Don't delay! Jonathan's boy gathered up the arrows, and came to his master. ^38

But the boy didn't know anything:  only [[people/Jonathan_2|Jonathan]] and [[people/David|David]] knew the matter. ^39

[[people/Jonathan_2|Jonathan]] gave his weapons to his boy, and said to him, Go, carry them to the city. ^40

As soon as the boy was gone, [[people/David|David]] arose out of [a place] toward the South, and fell on his face to the ground, and bowed himself three times:  and they kissed one another, and wept one with another, until David exceeded. ^41

[[people/Jonathan_2|Jonathan]] said to [[people/David|David]], Go in peace, because we have sworn both of us in the name of Yahweh, saying, Yahweh shall be between me and you, and between my seed and your seed, forever. He arose and departed:  and Jonathan went into the city. ^42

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