---
type: chapter
book: Numbers 
book_id: 4 
chapter: 4
verses: 49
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
## Chapter 4
Yahweh spoke to [[people/Moses|Moses]] and to [[people/Aaron|Aaron]], saying, ^1

"Take a census of the sons of [[people/Kohath|Kohath]] from among the sons of [[people/Levi|Levi]], by their families, by their fathers' houses, ^2

from thirty years old and upward even until fifty years old, all who enter into the service, to do the work in the Tent of Meeting. ^3

This is the service of the sons of [[people/Kohath|Kohath]] in the Tent of Meeting, the most holy things. ^4

When the camp moves forward, [[people/Aaron|Aaron]] shall go in, and his sons, and they shall take down the veil of the screen, and cover the ark of the Testimony with it, ^5

and shall put a covering of sealskin on it, and shall spread over it a cloth all of blue, and shall put in its poles. ^6

On the table of show bread they shall spread a blue cloth, and put on it the dishes, the spoons, the bowls, and the cups with which to pour out; and the continual bread shall be on it. ^7

They shall spread on them a scarlet cloth, and cover the same with a covering of sealskin, and shall put in its poles. ^8

They shall take a blue cloth, and cover the lampstand of the light, and its lamps, and its snuffers, and its snuff dishes, and all its oil vessels, with which they minister to it. ^9

They shall put it and all its vessels within a covering of sealskin, and shall put it on the frame. ^10

On the golden altar they shall spread a blue cloth, and cover it with a covering of sealskin, and shall put in its poles. ^11

They shall take all the vessels of ministry, with which they minister in the sanctuary, and put them in a blue cloth, and cover them with a covering of sealskin, and shall put them on the frame. ^12

They shall take away the ashes from the altar, and spread a purple cloth on it. ^13

They shall put on it all its vessels, with which they minister about it, the fire pans, the flesh hooks, the shovels, and the basins; all the vessels of the altar; and they shall spread on it a covering of sealskin, and put in its poles. ^14

"When [[people/Aaron|Aaron]] and his sons have finished covering the sanctuary, and all the furniture of the sanctuary, as the camp moves forward; after that, the sons of [[people/Kohath|Kohath]] shall come to carry it: but they shall not touch the sanctuary, lest they die. These things are the burden of the sons of Kohath in the Tent of Meeting. ^15

"The charge of [[people/Eleazar|Eleazar]] the son of [[people/Aaron|Aaron]] the priest shall be the oil for the light, the sweet incense, the continual meal offering, and the anointing oil, the charge of all the tabernacle, and of all that is in it, the sanctuary, and its furnishings." ^16

Yahweh spoke to [[people/Moses|Moses]] and to [[people/Aaron|Aaron]], saying, ^17

"Don't cut off the tribe of the families of the Kohathites from among the Levites; ^18

but thus do to them, that they may live, and not die, when they approach to the most holy things:  [[people/Aaron|Aaron]] and his sons shall go in, and appoint them everyone to his service and to his burden; ^19

but they shall not go in to see the sanctuary even for a moment, lest they die." ^20

Yahweh spoke to [[people/Moses|Moses]], saying, ^21

"Take a census of the sons of [[people/Gershon|Gershon]] also, by their fathers' houses, by their families; ^22

from thirty years old and upward until fifty years old shall you number them; all who enter in to wait on the service, to do the work in the Tent of Meeting. ^23

This is the service of the families of the Gershonites, in serving and in bearing burdens: ^24

they shall carry the curtains of the tabernacle, and the Tent of Meeting, its covering, and the covering of sealskin that is above on it, and the screen for the door of the Tent of Meeting, ^25

and the hangings of the court, and the screen for the door of the gate of the court, which is by the tabernacle and around the altar, and their cords, and all the instruments of their service, and whatever shall be done with them. Therein shall they serve. ^26

At the commandment of [[people/Aaron|Aaron]] and his sons shall be all the service of the sons of the Gershonites, in all their burden, and in all their service; and you shall appoint to them in charge all their burden. ^27

This is the service of the families of the sons of the Gershonites in the Tent of Meeting:  and their charge shall be under the hand of [[people/Ithamar|Ithamar]] the son of [[people/Aaron|Aaron]] the priest. ^28

"As for the sons of [[people/Merari|Merari]], you shall number them by their families, by their fathers' houses; ^29

from thirty years old and upward even to fifty years old shall you number them, everyone who enters on the service, to do the work of the Tent of Meeting. ^30

This is the charge of their burden, according to all their service in the Tent of Meeting:  the tabernacle's boards, its bars, its pillars, its sockets, ^31

and the pillars of the court around it, and their sockets, and their pins, and their cords, with all their instruments, and with all their service:  and by name you shall appoint the instruments of the charge of their burden. ^32

This is the service of the families of the sons of [[people/Merari|Merari]], according to all their service, in the Tent of Meeting, under the hand of Ithamar the son of Aaron the priest." ^33

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] and the princes of the congregation numbered the sons of the Kohathites by their families, and by their fathers' houses, ^34

from thirty years old and upward even to fifty years old, everyone who entered into the service, for work in the Tent of Meeting. ^35

Those who were numbered of them by their families were two thousand seven hundred fifty. ^36

These are those who were numbered of the families of the Kohathites, all who served in the Tent of Meeting, whom [[people/Moses|Moses]] and [[people/Aaron|Aaron]] numbered according to the commandment of Yahweh by Moses. ^37

Those who were numbered of the sons of [[people/Gershon|Gershon]], their families, and by their fathers' houses, ^38

from thirty years old and upward even to fifty years old, everyone who entered into the service, for work in the Tent of Meeting, ^39

even those who were numbered of them, by their families, by their fathers' houses, were two thousand six hundred thirty. ^40

These are those who were numbered of the families of the sons of [[people/Gershon|Gershon]], all who served in the Tent of Meeting, whom [[people/Moses|Moses]] and [[people/Aaron|Aaron]] numbered according to the commandment of Yahweh. ^41

Those who were numbered of the families of the sons of [[people/Merari|Merari]], by their families, by their fathers' houses, ^42

from thirty years old and upward even to fifty years old, everyone who entered into the service, for work in the Tent of Meeting, ^43

even those who were numbered of them by their families, were three thousand two hundred. ^44

These are those who were numbered of the families of the sons of [[people/Merari|Merari]], whom [[people/Moses|Moses]] and [[people/Aaron|Aaron]] numbered according to the commandment of Yahweh by Moses. ^45

All those who were numbered of the Levites, whom [[people/Moses|Moses]] and [[people/Aaron|Aaron]] and the princes of Israel numbered, by their families, and by their fathers' houses, ^46

from thirty years old and upward even to fifty years old, everyone who entered in to do the work of service, and the work of bearing burdens in the Tent of Meeting, ^47

even those who were numbered of them, were eight thousand five hundred eighty. ^48

According to the commandment of Yahweh they were numbered by [[people/Moses|Moses]], everyone according to his service, and according to his burden. Thus were they numbered by him, as Yahweh commanded Moses. ^49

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