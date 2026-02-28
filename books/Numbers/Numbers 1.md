---
type: chapter
book: Numbers 
book_id: 4 
chapter: 1
verses: 54
---
# Numbers 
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
## Chapter 1
Yahweh spoke to Moses in the wilderness of Sinai, in the Tent of Meeting, on the first day of the second month, in the second year after they had come out of the land of Egypt, saying, ^1

"Take a census of all the congregation of the children of [[people/Jacob|Israel]], by their families, by their fathers' houses, according to the number of the names, every male, one by one; ^2

from twenty years old and upward, all who are able to go out to war in Israel.  You and [[people/Aaron|Aaron]] shall number them by their divisions. ^3

With you there shall be a man of every tribe; everyone head of his fathers' house. ^4

These are the names of the men who shall stand with you: Of [[people/Reuben|Reuben]]:  [[people/Elizur|Elizur]] the son of [[people/Shedeur|Shedeur]]. ^5

Of [[people/Simeon|Simeon]]:  [[people/Shelumiel|Shelumiel]] the son of [[people/Zurishaddai|Zurishaddai]]. ^6

Of [[people/Judah|Judah]]:  [[people/Nahshon|Nahshon]] the son of [[people/Amminadab|Amminadab]]. ^7

Of [[people/Issachar|Issachar]]:  [[people/Nethanel|Nethanel]] the son of [[people/Zuar|Zuar]]. ^8

Of [[people/Zebulun|Zebulun]]:  [[people/Eliab|Eliab]] the son of [[people/Helon|Helon]]. ^9

Of the children of [[people/Joseph|Joseph]]:  Of [[people/Ephraim|Ephraim]]:  [[people/Elishama|Elishama]] the son of [[people/Ammihud|Ammihud]]. Of [[people/Manasseh|Manasseh]]:  [[people/Gamaliel|Gamaliel]] the son of [[people/Pedahzur|Pedahzur]]. ^10

Of [[people/Benjamin|Benjamin]]:  [[people/Abidan|Abidan]] the son of [[people/Gideoni|Gideoni]]. ^11

Of [[people/Dan|Dan]]:  [[people/Ahiezer|Ahiezer]] the son of [[people/Ammishaddai|Ammishaddai]]. ^12

Of [[people/Asher|Asher]]:  [[people/Pagiel|Pagiel]] the son of [[people/Ochran|Ochran]]. ^13

Of [[people/Gad|Gad]]:  [[people/Eliasaph|Eliasaph]] the son of [[people/Deuel|Deuel]]. ^14

Of [[people/Naphtali|Naphtali]]:  [[people/Ahira|Ahira]] the son of [[people/Enan|Enan]]." ^15

These are those who were called of the congregation, the princes of the tribes of their fathers; they were the heads of the thousands of Israel. ^16

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] took these men who are mentioned by name. ^17

They assembled all the congregation together on the first day of the second month; and they declared their ancestry by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, one by one. ^18

As Yahweh commanded [[people/Moses|Moses]], so he numbered them in the wilderness of Sinai. ^19

The children of [[people/Reuben|Reuben]], [[people/Jacob|Israel]]'s firstborn, their generations, by their families, by their fathers' houses, according to the number of the names, one by one, every male from twenty years old and upward, all who were able to go out to war; ^20

those who were numbered of them, of the tribe of [[people/Reuben|Reuben]], were forty-six thousand five hundred. ^21

Of the children of [[people/Simeon|Simeon]], their generations, by their families, by their fathers' houses, those who were numbered of it, according to the number of the names, one by one, every male from twenty years old and upward, all who were able to go out to war; ^22

those who were numbered of them, of the tribe of [[people/Simeon|Simeon]], were fifty-nine thousand three hundred. ^23

Of the children of [[people/Gad|Gad]], their generations, by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, all who were able to go out to war; ^24

those who were numbered of them, of the tribe of [[people/Gad|Gad]], were forty-five thousand six hundred fifty. ^25

Of the children of [[people/Judah|Judah]], their generations, by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, all who were able to go out to war; ^26

those who were numbered of them, of the tribe of [[people/Judah|Judah]], were sixty-four thousand six hundred. ^27

Of the children of [[people/Issachar|Issachar]], their generations, by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, all who were able to go out to war; ^28

those who were numbered of them, of the tribe of [[people/Issachar|Issachar]], were fifty-four thousand four hundred. ^29

Of the children of [[people/Zebulun|Zebulun]], their generations, by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, all who were able to go out to war; ^30

those who were numbered of them, of the tribe of [[people/Zebulun|Zebulun]], were fifty-seven thousand four hundred. ^31

Of the children of [[people/Joseph|Joseph]], of the children of [[people/Ephraim|Ephraim]], their generations, by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, all who were able to go out to war; ^32

those who were numbered of them, of the tribe of [[people/Ephraim|Ephraim]], were forty thousand five hundred. ^33

Of the children of [[people/Manasseh|Manasseh]], their generations, by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, all who were able to go out to war; ^34

those who were numbered of them, of the tribe of [[people/Manasseh|Manasseh]], were thirty-two thousand two hundred. ^35

Of the children of [[people/Benjamin|Benjamin]], their generations, by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, all who were able to go out to war; ^36

those who were numbered of them, of the tribe of [[people/Benjamin|Benjamin]], were thirty-five thousand four hundred. ^37

Of the children of [[people/Dan|Dan]], their generations, by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, all who were able to go forth to war; ^38

those who were numbered of them, of the tribe of [[people/Dan|Dan]], were sixty-two thousand seven hundred. ^39

Of the children of [[people/Asher|Asher]], their generations, by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, all who were able to go forth to war; ^40

those who were numbered of them, of the tribe of [[people/Asher|Asher]], were forty-one thousand five hundred. ^41

Of the children of [[people/Naphtali|Naphtali]], their generations, by their families, by their fathers' houses, according to the number of the names, from twenty years old and upward, all who were able to go forth to war; ^42

those who were numbered of them, of the tribe of [[people/Naphtali|Naphtali]], were fifty-three thousand four hundred. ^43

These are those who were numbered, whom [[people/Moses|Moses]] and [[people/Aaron|Aaron]] numbered, and the princes of Israel, being twelve men: they were each one for his fathers' house. ^44

So all those who were numbered of the children of [[people/Jacob|Israel]] by their fathers' houses, from twenty years old and upward, all who were able to go out to war in Israel; ^45

even all those who were numbered were six hundred three thousand five hundred fifty. ^46

But the Levites after the tribe of their fathers were not numbered among them. ^47

For Yahweh spoke to [[people/Moses|Moses]], saying, ^48

"Only the tribe of [[people/Levi|Levi]] you shall not number, neither shall you take a census of them among the children of [[people/Jacob|Israel]]; ^49

but appoint the Levites over the Tabernacle of the Testimony, and over all its furnishings, and over all that belongs to it. They shall carry the tabernacle, and all its furnishings; and they shall take care of it, and shall encamp around it. ^50

When the tabernacle is to move, the Levites shall take it down; and when the tabernacle is to be set up, the Levites shall set it up.  The stranger who comes near shall be put to death. ^51

The children of [[people/Jacob|Israel]] shall pitch their tents, every man by his own camp, and every man by his own standard, according to their divisions. ^52

But the Levites shall encamp around the Tabernacle of the Testimony, that there may be no wrath on the congregation of the children of [[people/Jacob|Israel]]:  and the Levites shall be responsible for the Tabernacle of the Testimony." ^53

Thus the children of [[people/Jacob|Israel]] did.  According to all that Yahweh commanded [[people/Moses|Moses]], so they did. ^54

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