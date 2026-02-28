---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 17
verses: 29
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
## Chapter 17
Moreover [[people/Ahithophel|Ahithophel]] said to [[people/Absalom|Absalom]], Let me now choose out twelve thousand men, and I will arise and pursue after [[people/David|David]] this night: ^1

and I will come on him while he is weary and exhausted, and will make him afraid; and all the people who are with him shall flee; and I will strike the king only; ^2

and I will bring back all the people to you:  the man whom you seek is as if all returned:  [so] all the people shall be in peace. ^3

The saying pleased [[people/Absalom|Absalom]] well, and all the elders of Israel. ^4

Then said [[people/Absalom|Absalom]], Call now [[people/Hushai|Hushai]] the Archite also, and let us hear likewise what he says. ^5

When [[people/Hushai|Hushai]] was come to [[people/Absalom|Absalom]], Absalom spoke to him, saying, [[people/Ahithophel|Ahithophel]] has spoken after this manner: shall we do [after] his saying? if not, speak up. ^6

[[people/Hushai|Hushai]] said to [[people/Absalom|Absalom]], The counsel that [[people/Ahithophel|Ahithophel]] has given this time is not good. ^7

[[people/Hushai|Hushai]] said moreover, You know your father and his men, that they are mighty men, and they are fierce in their minds, as a bear robbed of her cubs in the field; and your father is a man of war, and will not lodge with the people. ^8

Behold, he is hid now in some pit, or in some [other] place: and it will happen, when some of them are fallen at the first, that whoever hears it will say, There is a slaughter among the people who follow [[people/Absalom|Absalom]]. ^9

Even he who is valiant, whose heart is as the heart of a lion, will utterly melt; for all Israel knows that your father is a mighty man, and those who are with him are valiant men. ^10

But I counsel that all Israel be gathered together to you, from Dan even to Beersheba, as the sand that is by the sea for multitude; and that you go to battle in your own person. ^11

So shall we come on him in some place where he shall be found, and we will light on him as the dew falls on the ground; and of him and of all the men who are with him we will not leave so much as one. ^12

Moreover, if he be gotten into a city, then shall all Israel bring ropes to that city, and we will draw it into the river, until there not be one small stone found there. ^13

[[people/Absalom|Absalom]] and all the men of Israel said, The counsel of [[people/Hushai|Hushai]] the Archite is better than the counsel of [[people/Ahithophel|Ahithophel]]. For Yahweh had ordained to defeat the good counsel of Ahithophel, to the intent that Yahweh might bring evil on Absalom. ^14

Then said [[people/Hushai|Hushai]] to [[people/Zadok|Zadok]] and to [[people/Abiathar|Abiathar]] the priests, Thus and thus did [[people/Ahithophel|Ahithophel]] counsel [[people/Absalom|Absalom]] and the elders of Israel; and thus and thus have I counseled. ^15

Now therefore send quickly, and tell [[people/David|David]], saying, Don't lodge this night at the fords of the wilderness, but by all means pass over; lest the king be swallowed up, and all the people who are with him. ^16

Now [[people/Jonathan_3|Jonathan]] and [[people/Ahimaaz_2|Ahimaaz]] were staying by En Rogel; and a female servant used to go and tell them; and they went and told king David: for they might not be seen to come into the city. ^17

But a boy saw them, and told [[people/Absalom|Absalom]]:  and they went both of them away quickly, and came to the house of a man in Bahurim, who had a well in his court; and they went down there. ^18

The woman took and spread the covering over the well's mouth, and strewed bruised grain thereon; and nothing was known. ^19

[[people/Absalom|Absalom]]'s servants came to the woman to the house; and they said, Where are [[people/Ahimaaz_2|Ahimaaz]] and [[people/Jonathan_3|Jonathan]]?  The woman said to them, They have gone over the brook of water.  When they had sought and could not find them, they returned to Jerusalem. ^20

It happened, after they had departed, that they came up out of the well, and went and told king [[people/David|David]]; and they said to David, Arise you, and pass quickly over the water; for thus has [[people/Ahithophel|Ahithophel]] counseled against you. ^21

Then [[people/David|David]] arose, and all the people who were with him, and they passed over the Jordan:  by the morning light there lacked not one of them who had not gone over the Jordan. ^22

When [[people/Ahithophel|Ahithophel]] saw that his counsel was not followed, he saddled his donkey, and arose, and got him home, to his city, and set his house in order, and hanged himself; and he died, and was buried in the tomb of his father. ^23

Then [[people/David|David]] came to Mahanaim.  [[people/Absalom|Absalom]] passed over the Jordan, he and all the men of Israel with him. ^24

[[people/Absalom|Absalom]] set [[people/Amasa|Amasa]] over the army instead of [[people/Joab|Joab]]. Now Amasa was the son of a man, whose name was [[people/Ithra|Ithra]] the Israelite, who went in to [[people/Abigail_2|Abigail]] the daughter of [[people/Nahash_2|Nahash]], sister to [[people/Zeruiah|Zeruiah]], Joab's mother. ^25

Israel and [[people/Absalom|Absalom]] encamped in the land of Gilead. ^26

It happened, when [[people/David|David]] was come to Mahanaim, that [[people/Shobi|Shobi]] the son of [[people/Nahash|Nahash]] of Rabbah of the children of [[people/Ben-ammi|Ammon]], and [[people/Machir_2|Machir]] the son of [[people/Ammiel_2|Ammiel]] of Lodebar, and [[people/Barzillai|Barzillai]] the Gileadite of Rogelim, ^27

brought beds, and basins, and earthen vessels, and wheat, and barley, and meal, and parched [grain], and beans, and lentils, and parched [pulse], ^28

and honey, and butter, and sheep, and cheese of the herd, for [[people/David|David]], and for the people who were with him, to eat: for they said, The people are hungry, and weary, and thirsty, in the wilderness. ^29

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