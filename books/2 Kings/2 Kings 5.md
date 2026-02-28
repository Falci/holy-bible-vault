---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 5
verses: 27
---
# 2 Kings 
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
## Chapter 5
Now [[people/Naaman_2|Naaman]], captain of the army of the king of Syria, was a great man with his master, and honorable, because by him Yahweh had given victory to Syria:  he was also a mighty man of valor, [but he was] a leper. ^1

The Syrians had gone out in bands, and had brought away captive out of the land of Israel a little maiden; and she waited on [[people/Naaman_2|Naaman]]'s wife. ^2

She said to her mistress, Would that my lord were with the prophet who is in Samaria! then would he recover him of his leprosy. ^3

One went in, and told his lord, saying, Thus and thus said the maiden who is of the land of Israel. ^4

The king of Syria said, Go now, and I will send a letter to the king of Israel.  He departed, and took with him ten talents of silver, and six thousand [pieces] of gold, and ten changes of clothing. ^5

He brought the letter to the king of Israel, saying, Now when this letter is come to you, behold, I have sent [[people/Naaman_2|Naaman]] my servant to you, that you may recover him of his leprosy. ^6

It happened, when the king of Israel had read the letter, that he tore his clothes, and said, Am I [[people/YHVH|God]], to kill and to make alive, that this man does send to me to recover a man of his leprosy? but consider, I pray you, and see how he seeks a quarrel against me. ^7

It was so, when [[people/Elisha|Elisha]] the [[people/Elisha|man of God]] heard that the king of Israel had torn his clothes, that he sent to the king, saying, Why have you torn your clothes? let him come now to me, and he shall know that there is a prophet in Israel. ^8

So [[people/Naaman_2|Naaman]] came with his horses and with his chariots, and stood at the door of the house of [[people/Elisha|Elisha]]. ^9

[[people/Elisha|Elisha]] sent a messenger to him, saying, Go and wash in the Jordan seven times, and your flesh shall come again to you, and you shall be clean. ^10

But [[people/Naaman_2|Naaman]] was angry, and went away, and said, Behold, I thought, He will surely come out to me, and stand, and call on the name of Yahweh his God, and wave his hand over the place, and recover the leper. ^11

Aren't Abanah and Pharpar, the rivers of Damascus, better than all the waters of Israel? may I not wash in them, and be clean? So he turned and went away in a rage. ^12

His servants came near, and spoke to him, and said, My father, if the prophet had bid you do some great thing, wouldn't you have done it? how much rather then, when he says to you, Wash, and be clean? ^13

Then went he down, and dipped [himself] seven times in the Jordan, according to the saying of the [[people/Elisha|man of God]]; and his flesh came again like the flesh of a little child, and he was clean. ^14

He returned to the [[people/Elisha|man of God]], he and all his company, and came, and stood before him; and he said, See now, I know that there is no [[people/YHVH|God]] in all the earth, but in Israel: now therefore, please take a present from your servant. ^15

But he said, As Yahweh lives, before whom I stand, I will receive none.  He urged him to take it; but he refused. ^16

[[people/Naaman_2|Naaman]] said, If not, yet, please let there be given to your servant two mules' burden of earth; for your servant will henceforth offer neither burnt offering nor sacrifice to other gods, but to Yahweh. ^17

In this thing Yahweh pardon your servant:  when my master goes into the house of Rimmon to worship there, and he leans on my hand, and I bow myself in the house of Rimmon, when I bow myself in the house of Rimmon, Yahweh pardon your servant in this thing. ^18

He said to him, Go in peace.  So he departed from him a little way. ^19

But [[people/Gehazi|Gehazi]] the servant of [[people/Elisha|Elisha]] the [[people/Elisha|man of God]], said, Behold, my master has spared this [[people/Naaman_2|Naaman]] the Syrian, in not receiving at his hands that which he brought:  as Yahweh lives, I will run after him, and take somewhat of him. ^20

So [[people/Gehazi|Gehazi]] followed after [[people/Naaman_2|Naaman]].  When Naaman saw one running after him, he alighted from the chariot to meet him, and said, Is all well? ^21

He said, All is well.  My master has sent me, saying, Behold, even now there are come to me from the hill country of Ephraim two young men of the sons of the prophets; please give them a talent of silver, and two changes of clothing. ^22

[[people/Naaman_2|Naaman]] said, Be pleased to take two talents.  He urged him, and bound two talents of silver in two bags, with two changes of clothing, and laid them on two of his servants; and they bore them before him. ^23

When he came to the hill, he took them from their hand, and bestowed them in the house; and he let the men go, and they departed. ^24

But he went in, and stood before his master.  [[people/Elisha|Elisha]] said to him, Whence come you, [[people/Gehazi|Gehazi]]?  He said, Your servant went no where. ^25

He said to him, Didn't my heart go with you, when the man turned from his chariot to meet you?  Is it a time to receive money, and to receive garments, and olive groves and vineyards, and sheep and oxen, and male servants and female servants? ^26

The leprosy therefore of [[people/Naaman_2|Naaman]] shall cleave to you, and to your seed forever.  He went out from his presence a leper [as white] as snow. ^27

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