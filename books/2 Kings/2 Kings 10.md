---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 10
verses: 36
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
## Chapter 10
Now [[people/Ahab|Ahab]] had seventy sons in Samaria.  [[people/Jehu_2|Jehu]] wrote letters, and sent to Samaria, to the rulers of Jezreel, even the elders, and to those who brought up [the sons of] Ahab, saying, ^1

Now as soon as this letter comes to you, seeing your master's sons are with you, and there are with you chariots and horses, a fortified city also, and armor; ^2

look you out the best and meet of your master's sons, and set him on his father's throne, and fight for your master's house. ^3

But they were exceedingly afraid, and said, Behold, the two kings didn't stand before him:  how then shall we stand? ^4

He who was over the household, and he who was over the city, the elders also, and those who brought up [the children], sent to [[people/Jehu_2|Jehu]], saying, We are your servants, and will do all that you shall bid us; we will not make any man king: you do that which is good in your eyes. ^5

Then he wrote a letter the second time to them, saying, If you be on my side, and if you will listen to my voice, take the heads of the men your master's sons, and come to me to Jezreel by tomorrow this time.  Now the king's sons, being seventy persons, were with the great men of the city, who brought them up. ^6

It happened, when the letter came to them, that they took the king's sons, and killed them, even seventy persons, and put their heads in baskets, and sent them to him to Jezreel. ^7

There came a messenger, and told him, saying, They have brought the heads of the king's sons.  He said, Lay you them in two heaps at the entrance of the gate until the morning. ^8

It happened in the morning, that he went out, and stood, and said to all the people, You are righteous: behold, I conspired against my master, and killed him; but who struck all these? ^9

Know now that there shall fall to the earth nothing of the word of Yahweh, which Yahweh spoke concerning the house of [[people/Ahab|Ahab]]: for Yahweh has done that which he spoke by his servant [[people/Elijah|Elijah]]. ^10

So [[people/Jehu_2|Jehu]] struck all that remained of the house of [[people/Ahab|Ahab]] in Jezreel, and all his great men, and his familiar friends, and his priests, until he left him none remaining. ^11

He arose and departed, and went to Samaria.  As he was at the shearing house of the shepherds in the way, ^12

[[people/Jehu_2|Jehu]] met with the brothers of [[people/Ahaziah_2|Ahaziah]] king of Judah, and said, Who are you?  They answered, We are the brothers of Ahaziah: and we go down to Greet the children of the king and the children of the queen. ^13

He said, Take them alive.  They took them alive, and killed them at the pit of the shearing house, even two and forty men; neither left he any of them. ^14

When he was departed there, he lighted on [[people/Jehonadab|Jehonadab]] the son of [[people/Rechab_2|Rechab]] coming to meet him; and he greeted him, and said to him, Is your heart right, as my heart is with your heart? Jehonadab answered, It is.  If it be, give me your hand. He gave him his hand; and he took him up to him into the chariot. ^15

He said, Come with me, and see my zeal for Yahweh. So they made him ride in his chariot. ^16

When he came to Samaria, he struck all who remained to [[people/Ahab|Ahab]] in Samaria, until he had destroyed him, according to the word of Yahweh, which he spoke to [[people/Elijah|Elijah]]. ^17

[[people/Jehu_2|Jehu]] gathered all the people together, and said to them, [[people/Ahab|Ahab]] served Baal a little; but Jehu will serve him much. ^18

Now therefore call to me all the prophets of Baal, all his worshippers, and all his priests; let none be wanting: for I have a great sacrifice [to do] to Baal; whoever shall be wanting, he shall not live.  But [[people/Jehu_2|Jehu]] did it in subtlety, to the intent that he might destroy the worshippers of Baal. ^19

[[people/Jehu_2|Jehu]] said, Sanctify a solemn assembly for Baal. They proclaimed it. ^20

[[people/Jehu_2|Jehu]] sent through all Israel:  and all the worshippers of Baal came, so that there was not a man left that didn't come. They came into the house of Baal; and the house of Baal was filled from one end to another. ^21

He said to him who was over the vestry, Bring forth vestments for all the worshippers of Baal.  He brought them forth vestments. ^22

[[people/Jehu_2|Jehu]] went, and [[people/Jehonadab|Jehonadab]] the son of [[people/Rechab_2|Rechab]], into the house of Baal; and he said to the worshippers of Baal, Search, and look that there be here with you none of the servants of Yahweh, but the worshippers of Baal only. ^23

They went in to offer sacrifices and burnt offerings. Now [[people/Jehu_2|Jehu]] had appointed him eighty men outside, and said, If any of the men whom I bring into your hands escape, [he who lets him go], his life shall be for the life of him. ^24

It happened, as soon as he had made an end of offering the burnt offering, that [[people/Jehu_2|Jehu]] said to the guard and to the captains, Go in, and kill them; let none come forth. They struck them with the edge of the sword; and the guard and the captains cast them out, and went to the city of the house of Baal. ^25

They brought forth the pillars that were in the house of Baal, and burned them. ^26

They broke down the pillar of Baal, and broke down the house of Baal, and made it a latrine, to this day. ^27

Thus [[people/Jehu_2|Jehu]] destroyed Baal out of Israel. ^28

However from the sins of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], with which he made Israel to sin, [[people/Jehu_2|Jehu]] didn't depart from after them, [to wit], the golden calves that were in Bethel, and that were in Dan. ^29

Yahweh said to [[people/Jehu_2|Jehu]], Because you have done well in executing that which is right in my eyes, [and] have done to the house of [[people/Ahab|Ahab]] according to all that was in my heart, your sons of the fourth generation shall sit on the throne of Israel. ^30

But [[people/Jehu_2|Jehu]] took no heed to walk in the law of Yahweh, the God of Israel, with all his heart:  he didn't depart from the sins of [[people/Jeroboam|Jeroboam]], with which he made Israel to sin. ^31

In those days Yahweh began to cut off from Israel: and [[people/Hazael|Hazael]] struck them in all the borders of Israel; ^32

from the Jordan eastward, all the land of Gilead, the Gadites, and the Reubenites, and the Manassites, from Aroer, which is by the valley of the Arnon, even Gilead and Bashan. ^33

Now the rest of the acts of [[people/Jehu_2|Jehu]], and all that he did, and all his might, aren't they written in the book of the chronicles of the kings of Israel? ^34

[[people/Jehu_2|Jehu]] slept with his fathers; and they buried him in Samaria. [[people/Jehoahaz|Jehoahaz]] his son reigned in his place. ^35

The time that [[people/Jehu_2|Jehu]] reigned over Israel in Samaria was twenty-eight years. ^36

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