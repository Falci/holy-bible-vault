---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 24
verses: 23
---
# Leviticus 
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
## Chapter 24
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

"Command the children of [[people/Jacob|Israel]], that they bring to you pure olive oil beaten for the light, to cause a lamp to burn continually. ^2

Outside of the veil of the Testimony, in the Tent of Meeting, shall [[people/Aaron|Aaron]] keep it in order from evening to morning before Yahweh continually:  it shall be a statute forever throughout your generations. ^3

He shall keep in order the lamps on the pure gold lampstand before Yahweh continually. ^4

"You shall take fine flour, and bake twelve cakes of it: two tenth parts of an ephah shall be in one cake. ^5

You shall set them in two rows, six on a row, on the pure gold table before Yahweh. ^6

You shall put pure frankincense on each row, that it may be to the bread for a memorial, even an offering made by fire to Yahweh. ^7

Every Sabbath day he shall set it in order before Yahweh continually.  It is on the behalf of the children of [[people/Jacob|Israel]] an everlasting covenant. ^8

It shall be for [[people/Aaron|Aaron]] and his sons; and they shall eat it in a holy place:  for it is most holy to him of the offerings of Yahweh made by fire by a perpetual statute." ^9

The son of an Israelite woman, whose father was an Egyptian, went out among the children of Israel; and the son of the Israelite woman and a man of Israel strove together in the camp. ^10

The son of the Israelite woman blasphemed the Name, and cursed; and they brought him to [[people/Moses|Moses]].  His mother's name was [[people/Shelomith|Shelomith]], the daughter of [[people/Dibri|Dibri]], of the tribe of [[people/Dan|Dan]]. ^11

They put him in custody, until the will of Yahweh should be declared to them. ^12

Yahweh spoke to [[people/Moses|Moses]], saying, ^13

"Bring out of the camp him who cursed; and let all who heard him lay their hands on his head, and let all the congregation stone him. ^14

You shall speak to the children of [[people/Jacob|Israel]], saying, 'Whoever curses his [[people/YHVH|God]] shall bear his sin. ^15

He who blasphemes the name of Yahweh, he shall surely be put to death; all the congregation shall certainly stone him: the foreigner as well as the native-born, when he blasphemes the Name, shall be put to death. ^16

"'He who strikes any man mortally shall surely be put to death. ^17

He who strikes an animal mortally shall make it good, life for life. ^18

If anyone injures his neighbor; as he has done, so shall it be done to him: ^19

fracture for fracture, eye for eye, tooth for tooth; as he has injured someone, so shall it be done to him. ^20

He who kills an animal shall make it good; and he who kills a man shall be put to death. ^21

You shall have one kind of law, for the foreigner as well as the native-born: for I am Yahweh your God.'" ^22

[[people/Moses|Moses]] spoke to the children of [[people/Jacob|Israel]]; and they brought forth him who had cursed out of the camp, and stoned him with stones. The children of Israel did as Yahweh commanded Moses. ^23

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