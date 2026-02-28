---
type: chapter
book: Numbers 
book_id: 4 
chapter: 3
verses: 51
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
## Chapter 3
Now this is the history of the generations of [[people/Aaron|Aaron]] and [[people/Moses|Moses]] in the day that Yahweh spoke with Moses in Mount Sinai. ^1

These are the names of the sons of [[people/Aaron|Aaron]]:  [[people/Nadab|Nadab]] the firstborn, and [[people/Abihu|Abihu]], [[people/Eleazar|Eleazar]], and [[people/Ithamar|Ithamar]]. ^2

These are the names of the sons of [[people/Aaron|Aaron]], the priests who were anointed, whom he consecrated to minister in the priest's office. ^3

[[people/Nadab|Nadab]] and [[people/Abihu|Abihu]] died before Yahweh, when they offered strange fire before Yahweh, in the wilderness of Sinai, and they had no children.  [[people/Eleazar|Eleazar]] and [[people/Ithamar|Ithamar]] ministered in the priest's office in the presence of [[people/Aaron|Aaron]] their father. ^4

Yahweh spoke to [[people/Moses|Moses]], saying, ^5

"Bring the tribe of [[people/Levi|Levi]] near, and set them before [[people/Aaron|Aaron]] the priest, that they may minister to him. ^6

They shall keep his charge, and the charge of the whole congregation before the Tent of Meeting, to do the service of the tabernacle. ^7

They shall keep all the furnishings of the Tent of Meeting, and the obligations of the children of Israel, to do the service of the tabernacle. ^8

You shall give the Levites to [[people/Aaron|Aaron]] and to his sons.  They are wholly given to him on the behalf of the children of [[people/Jacob|Israel]]. ^9

You shall appoint [[people/Aaron|Aaron]] and his sons, and they shall keep their priesthood.  The stranger who comes near shall be put to death." ^10

Yahweh spoke to [[people/Moses|Moses]], saying, ^11

"Behold, I have taken the Levites from among the children of [[people/Jacob|Israel]] instead of all the firstborn who open the womb among the children of Israel; and the Levites shall be mine: ^12

for all the firstborn are mine.  On the day that I struck down all the firstborn in the land of Egypt I made holy to me all the firstborn in Israel, both man and animal. They shall be mine.  I am Yahweh." ^13

Yahweh spoke to [[people/Moses|Moses]] in the wilderness of Sinai, saying, ^14

"Number the children of [[people/Levi|Levi]] by their fathers' houses, by their families:  every male from a month old and upward shall you number." ^15

[[people/Moses|Moses]] numbered them according to the word of Yahweh, as he was commanded. ^16

These were the sons of [[people/Levi|Levi]] by their names:  [[people/Gershon|Gershon]], and [[people/Kohath|Kohath]], and [[people/Merari|Merari]]. ^17

These are the names of the sons of [[people/Gershon|Gershon]] by their families: [[people/Libni|Libni]] and [[people/Shimei|Shimei]]. ^18

The sons of [[people/Kohath|Kohath]] by their families:  [[people/Amram|Amram]], and [[people/Izhar|Izhar]], [[people/Hebron|Hebron]], and [[people/Uzziel|Uzziel]]. ^19

The sons of [[people/Merari|Merari]] by their families:  [[people/Mahli|Mahli]] and [[people/Mushi|Mushi]]. These are the families of the Levites according to their fathers' houses. ^20

Of Gershon was the family of the Libnites, and the family of the Shimeites:  these are the families of the Gershonites. ^21

Those who were numbered of them, according to the number of all the males, from a month old and upward, even those who were numbered of them were seven thousand five hundred. ^22

The families of the Gershonites shall encamp behind the tabernacle westward. ^23

The prince of the fathers' house of the Gershonites shall be [[people/Eliasaph_2|Eliasaph]] the son of [[people/Lael|Lael]]. ^24

The charge of the sons of [[people/Gershon|Gershon]] in the Tent of Meeting shall be the tabernacle, and the tent, its covering, and the screen for the door of the Tent of Meeting, ^25

and the hangings of the court, and the screen for the door of the court, which is by the tabernacle, and around the altar, and its cords for all of its service. ^26

Of [[people/Kohath|Kohath]] was the family of the Amramites, and the family of the Izharites, and the family of the Hebronites, and the family of the Uzzielites:  these are the families of the Kohathites. ^27

According to the number of all the males, from a month old and upward, there were eight thousand six hundred, keeping the charge of the sanctuary. ^28

The families of the sons of [[people/Kohath|Kohath]] shall encamp on the south side of the tabernacle. ^29

The prince of the fathers' house of the families of the Kohathites shall be [[people/Elzaphan|Elizaphan]] the son of [[people/Uzziel|Uzziel]]. ^30

Their charge shall be the ark, the table, the lamp stand, the altars, the vessels of the sanctuary with which they minister, and the screen, and all its service. ^31

[[people/Eleazar|Eleazar]] the son of [[people/Aaron|Aaron]] the priest shall be prince of the princes of the Levites, with the oversight of those who keep the charge of the sanctuary. ^32

Of [[people/Merari|Merari]] was the family of the Mahlites, and the family of the Mushites.  These are the families of Merari. ^33

Those who were numbered of them, according to the number of all the males, from a month old and upward, were six thousand two hundred. ^34

The prince of the fathers' house of the families of [[people/Merari|Merari]] was [[people/Zuriel|Zuriel]] the son of [[people/Abihail|Abihail]].  They shall encamp on the north side of the tabernacle. ^35

The appointed charge of the sons of [[people/Merari|Merari]] shall be the tabernacle's boards, its bars, its pillars, its sockets, all its instruments, all its service, ^36

the pillars of the court around it, their sockets, their pins, and their cords. ^37

Those who encamp before the tabernacle eastward, in front of the Tent of Meeting toward the sunrise, shall be [[people/Moses|Moses]], and [[people/Aaron|Aaron]] and his sons, keeping the charge of the sanctuary for the charge of the children of [[people/Jacob|Israel]]. The stranger who comes near shall be put to death. ^38

All who were numbered of the Levites, whom [[people/Moses|Moses]] and [[people/Aaron|Aaron]] numbered at the commandment of Yahweh, by their families, all the males from a month old and upward, were twenty-two thousand. ^39

Yahweh said to [[people/Moses|Moses]], "Number all the firstborn males of the children of [[people/Jacob|Israel]] from a month old and upward, and take the number of their names. ^40

You shall take the Levites for me (I am Yahweh) instead of all the firstborn among the children of [[people/Jacob|Israel]]; and the livestock of the Levites instead of all the firstborn among the livestock of the children of Israel." ^41

[[people/Moses|Moses]] numbered, as Yahweh commanded him, all the firstborn among the children of [[people/Jacob|Israel]]. ^42

All the firstborn males according to the number of names, from a month old and upward, of those who were numbered of them, were twenty-two thousand two hundred seventy-three. ^43

Yahweh spoke to [[people/Moses|Moses]], saying, ^44

"Take the Levites instead of all the firstborn among the children of [[people/Jacob|Israel]], and the livestock of the Levites instead of their livestock; and the Levites shall be mine. I am Yahweh. ^45

For the redemption of the two hundred seventy-three of the firstborn of the children of [[people/Jacob|Israel]], who exceed the number of the Levites, ^46

you shall take five shekels apiece for each one; after the shekel of the sanctuary you shall take them (the shekel is twenty gerahs): ^47

and you shall give the money, with which the remainder of them is redeemed, to [[people/Aaron|Aaron]] and to his sons." ^48

[[people/Moses|Moses]] took the redemption money from those who exceeded the number of those who were redeemed by the Levites; ^49

from the firstborn of the children of [[people/Jacob|Israel]] he took the money, one thousand three hundred sixty-five shekels, after the shekel of the sanctuary: ^50

and [[people/Moses|Moses]] gave the redemption money to [[people/Aaron|Aaron]] and to his sons, according to the word of Yahweh, as Yahweh commanded Moses. ^51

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