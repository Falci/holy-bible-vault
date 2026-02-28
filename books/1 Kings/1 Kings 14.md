---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 14
verses: 31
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
## Chapter 14
At that time [[people/Abijah_2|Abijah]] the son of [[people/Jeroboam|Jeroboam]] fell sick. ^1

[[people/Jeroboam|Jeroboam]] said to his wife, Please get up and disguise yourself, that you not be known to be the wife of Jeroboam; and get you to Shiloh:  behold, there is [[people/Ahijah|Ahijah]] the prophet, who spoke concerning me that I should be king over this people. ^2

Take with you ten loaves, and cakes, and a jar of honey, and go to him:  he will tell you what shall become of the child. ^3

[[people/Jeroboam|Jeroboam]]'s wife did so, and arose, and went to Shiloh, and came to the house of [[people/Ahijah|Ahijah]].  Now Ahijah could not see; for his eyes were set by reason of his age. ^4

Yahweh said to [[people/Ahijah|Ahijah]], Behold, the wife of [[people/Jeroboam|Jeroboam]] comes to inquire of you concerning her son; for he is sick: thus and thus shall you tell her; for it will be, when she comes in, that she will feign herself to be another woman. ^5

It was so, when [[people/Ahijah|Ahijah]] heard the sound of her feet, as she came in at the door, that he said, Come in, you wife of [[people/Jeroboam|Jeroboam]]; why feign you yourself to be another? for I am sent to you with heavy news. ^6

Go, tell [[people/Jeroboam|Jeroboam]], Thus says Yahweh, the God of Israel:  Because I exalted you from among the people, and made you prince over my people Israel, ^7

and tore the kingdom away from the house of [[people/David|David]], and gave it you; and yet you have not been as my servant David, who kept my commandments, and who followed me with all his heart, to do that only which was right in my eyes, ^8

but have done evil above all who were before you, and have gone and made you other gods, and molten images, to provoke me to anger, and have cast me behind your back: ^9

therefore, behold, I will bring evil on the house of [[people/Jeroboam|Jeroboam]], and will cut off from Jeroboam everyone who urinates on a wall,{or, male} him who is shut up and him who is left at large in Israel, and will utterly sweep away the house of Jeroboam, as a man sweeps away dung, until it be all gone. ^10

Him who dies of [[people/Jeroboam|Jeroboam]] in the city shall the dogs eat; and him who dies in the field shall the birds of the sky eat: for Yahweh has spoken it. ^11

Arise you therefore, get you to your house:  [and] when your feet enter into the city, the child shall die. ^12

All Israel shall mourn for him, and bury him; for he only of [[people/Jeroboam|Jeroboam]] shall come to the grave, because in him there is found some good thing toward Yahweh, the God of Israel, in the house of Jeroboam. ^13

Moreover Yahweh will raise him up a king over Israel, who shall cut off the house of [[people/Jeroboam|Jeroboam]] that day: but what? even now. ^14

For Yahweh will strike Israel, as a reed is shaken in the water; and he will root up Israel out of this good land which he gave to their fathers, and will scatter them beyond the River, because they have made their Asherim, provoking Yahweh to anger. ^15

He will give Israel up because of the sins of [[people/Jeroboam|Jeroboam]], which he has sinned, and with which he has made Israel to sin. ^16

[[people/Jeroboam|Jeroboam]]'s wife arose, and departed, and came to Tirzah: [and] as she came to the threshold of the house, the child died. ^17

All Israel buried him, and mourned for him, according to the word of Yahweh, which he spoke by his servant [[people/Ahijah|Ahijah]] the prophet. ^18

The rest of the acts of [[people/Jeroboam|Jeroboam]], how he warred, and how he reigned, behold, they are written in the book of the chronicles of the kings of Israel. ^19

The days which [[people/Jeroboam|Jeroboam]] reigned were two and twenty years: and he slept with his fathers, and [[people/Nadab_2|Nadab]] his son reigned in his place. ^20

[[people/Rehoboam|Rehoboam]] the son of [[people/Solomon|Solomon]] reigned in Judah.  Rehoboam was forty-one years old when he began to reign, and he reigned seventeen years in Jerusalem, the city which Yahweh had chosen out of all the tribes of [[people/Jacob|Israel]], to put his name there: and his mother's name was [[people/Naamah_2|Naamah]] the Ammonitess. ^21

Judah did that which was evil in the sight of Yahweh, and they provoked him to jealousy with their sins which they committed, above all that their fathers had done. ^22

For they also built them high places, and pillars, and Asherim, on every high hill, and under every green tree; ^23

and there were also sodomites in the land:  they did according to all the abominations of the nations which Yahweh drove out before the children of [[people/Jacob|Israel]]. ^24

It happened in the fifth year of king Rehoboam, that [[people/Pharaoh_5|Shishak]] king of Egypt came up against Jerusalem; ^25

and he took away the treasures of the house of Yahweh, and the treasures of the king's house; he even took away all: and he took away all the shields of gold which [[people/Solomon|Solomon]] had made. ^26

[[people/Rehoboam|King Rehoboam]] made in their place shields of brass, and committed them to the hands of the captains of the guard, who kept the door of the king's house. ^27

It was so, that as often as the king went into the house of Yahweh, the guard bore them, and brought them back into the guard chamber. ^28

Now the rest of the acts of [[people/Rehoboam|Rehoboam]], and all that he did, aren't they written in the book of the chronicles of the kings of Judah? ^29

There was war between [[people/Rehoboam|Rehoboam]] and [[people/Jeroboam|Jeroboam]] continually. ^30

[[people/Rehoboam|Rehoboam]] slept with his fathers, and was buried with his fathers in the city of [[people/David|David]]:  and his mother's name was [[people/Naamah_2|Naamah]] the Ammonitess. [[people/Abijam|Abijam]] his son reigned in his place. ^31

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