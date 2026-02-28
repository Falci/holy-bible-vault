---
type: chapter
book: Daniel 
book_id: 27 
chapter: 5
verses: 31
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
## Chapter 5
[[people/Belshazzar|Belshazzar]] the king made a great feast to a thousand of his lords, and drank wine before the thousand. ^1

[[people/Belshazzar|Belshazzar]], while he tasted the wine, commanded to bring the golden and silver vessels which [[people/Nebuchadnezzar|Nebuchadnezzar]] his father had taken out of the temple which was in Jerusalem; that the king and his lords, his wives and his concubines, might drink from them. ^2

Then they brought the golden vessels that were taken out of the temple of the house of [[people/YHVH|God]] which was at Jerusalem; and the king and his lords, his wives and his concubines, drank from them. ^3

They drank wine, and praised the gods of gold, and of silver, of brass, of iron, of wood, and of stone. ^4

In the same hour came forth the fingers of a man's hand, and wrote over against the lampstand on the plaster of the wall of the king's palace:  and the king saw the part of the hand that wrote. ^5

Then the king's face was changed in him, and his thoughts troubled him; and the joints of his thighs were loosened, and his knees struck one against another. ^6

The king cried aloud to bring in the enchanters, the Chaldeans, and the soothsayers.  The king spoke and said to the wise men of Babylon, Whoever shall read this writing, and show me the interpretation of it, shall be clothed with purple, and have a chain of gold about his neck, and shall be the third ruler in the kingdom. ^7

Then came in all the king's wise men; but they could not read the writing, nor make known to the king the interpretation. ^8

Then was king Belshazzar greatly troubled, and his face was changed in him, and his lords were perplexed. ^9

[Now] the queen by reason of the words of the king and his lords came into the banquet house:  the queen spoke and said, O king, live forever; don't let your thoughts trouble you, nor let your face be changed. ^10

There is a man in your kingdom, in whom is the spirit of the holy gods; and in the days of your father light and understanding and wisdom, like the wisdom of the gods, were found in him; and the king Nebuchadnezzar your father, the king, [I say], your father, made him master of the magicians, enchanters, Chaldeans, and soothsayers; ^11

because an excellent spirit, and knowledge, and understanding, interpreting of dreams, and showing of dark sentences, and dissolving of doubts, were found in the same [[people/Daniel_2|Daniel]], whom the king named [[people/Daniel_2|Belteshazzar]].  Now let Daniel be called, and he will show the interpretation. ^12

Then was [[people/Daniel_2|Daniel]] brought in before the king.  The king spoke and said to Daniel, Are you that Daniel, who are of the children of the captivity of Judah, whom the king my father brought out of Judah? ^13

I have heard of you, that the spirit of the gods is in you, and that light and understanding and excellent wisdom are found in you. ^14

Now the wise men, the enchanters, have been brought in before me, that they should read this writing, and make known to me the interpretation of it; but they could not show the interpretation of the thing. ^15

But I have heard of you, that you can give interpretations, and dissolve doubts; now if you can read the writing, and make known to me the interpretation of it, you shall be clothed with purple, and have a chain of gold about your neck, and shall be the third ruler in the kingdom. ^16

Then [[people/Daniel_2|Daniel]] answered before the king, Let your gifts be to yourself, and give your rewards to another; nevertheless I will read the writing to the king, and make known to him the interpretation. ^17

You king, the [[people/YHVH|Most High God]] gave [[people/Nebuchadnezzar|Nebuchadnezzar]] your father the kingdom, and greatness, and glory, and majesty: ^18

and because of the greatness that he gave him, all the peoples, nations, and languages trembled and feared before him: whom he would he killed, and whom he would he kept alive; and whom he would he raised up, and whom he would he put down. ^19

But when his heart was lifted up, and his spirit was hardened so that he dealt proudly, he was deposed from his kingly throne, and they took his glory from him: ^20

and he was driven from the sons of men, and his heart was made like the animals', and his dwelling was with the wild donkeys; he was fed with grass like oxen, and his body was wet with the dew of the sky; until he knew that the [[people/YHVH|Most High God]] rules in the kingdom of men, and that he sets up over it whoever he will. ^21

You his son, Belshazzar, have not humbled your heart, though you knew all this, ^22

but have lifted up yourself against the [[people/YHVH|Lord of heaven]]; and they have brought the vessels of his house before you, and you and your lords, your wives and your concubines, have drunk wine from them; and you have praised the gods of silver and gold, of brass, iron, wood, and stone, which don't see, nor hear, nor know; and the [[people/YHVH|God]] in whose hand your breath is, and whose are all your ways, you have not glorified. ^23

Then was the part of the hand sent from before him, and this writing was inscribed. ^24

This is the writing that was inscribed:  MENE, MENE, TEKEL, UPHARSIN. ^25

This is the interpretation of the thing:  MENE; [[people/YHVH|God]] has numbered your kingdom, and brought it to an end; ^26

TEKEL; you are weighed in the balances, and are found wanting. ^27

PERES; your kingdom is divided, and given to the Medes and Persians. ^28

Then commanded [[people/Belshazzar|Belshazzar]], and they clothed [[people/Daniel_2|Daniel]] with purple, and put a chain of gold about his neck, and made proclamation concerning him, that he should be the third ruler in the kingdom. ^29

In that night [[people/Belshazzar|Belshazzar]] the Chaldean King was slain. ^30

[[people/Darius|Darius]] the Mede received the kingdom, being about sixty-two years old. ^31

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