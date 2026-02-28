---
type: chapter
book: Numbers 
book_id: 4 
chapter: 7
verses: 89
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
## Chapter 7
It happened on the day that [[people/Moses|Moses]] had finished setting up the tabernacle, and had anointed it and sanctified it, with all its furniture, and the altar with all its vessels, and had anointed and sanctified them; ^1

that the princes of Israel, the heads of their fathers' houses, offered.  These were the princes of the tribes. These are they who were over those who were numbered: ^2

and they brought their offering before Yahweh, six covered wagons, and twelve oxen; a wagon for every two of the princes, and for each one an ox:  and they presented them before the tabernacle. ^3

Yahweh spoke to [[people/Moses|Moses]], saying, ^4

"Accept these from them, that they may be used in doing the service of the Tent of Meeting; and you shall give them to the Levites, to every man according to his service." ^5

[[people/Moses|Moses]] took the wagons and the oxen, and gave them to the Levites. ^6

He gave two wagons and four oxen to the sons of [[people/Gershon|Gershon]], according to their service: ^7

and he gave four wagons and eight oxen to the sons of [[people/Merari|Merari]], according to their service, under the direction of Ithamar the son of Aaron the priest. ^8

But to the sons of [[people/Kohath|Kohath]] he gave none, because the service of the sanctuary belonged to them; they carried it on their shoulders. ^9

The princes gave offerings for the dedication of the altar in the day that it was anointed, even the princes gave their offerings before the altar. ^10

Yahweh said to [[people/Moses|Moses]], "They shall offer their offering, each prince on his day, for the dedication of the altar." ^11

He who offered his offering the first day was [[people/Nahshon|Nahshon]] the son of [[people/Amminadab|Amminadab]], of the tribe of [[people/Judah|Judah]], ^12

and his offering was:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^13

one golden ladle of ten shekels, full of incense; ^14

one young bull, one ram, one male lamb a year old, for a burnt offering; ^15

one male goat for a sin offering; ^16

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old. This was the offering of [[people/Nahshon|Nahshon]] the son of [[people/Amminadab|Amminadab]]. ^17

On the second day [[people/Nethanel|Nethanel]] the son of [[people/Zuar|Zuar]], prince of Issachar, gave his offering. ^18

He offered for his offering:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^19

one golden ladle of ten shekels, full of incense; ^20

one young bull, one ram, one male lamb a year old, for a burnt offering; ^21

one male goat for a sin offering; ^22

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, five male lambs a year old. This was the offering of [[people/Nethanel|Nethanel]] the son of [[people/Zuar|Zuar]]. ^23

On the third day [[people/Eliab|Eliab]] the son of [[people/Helon|Helon]], prince of the children of [[people/Zebulun|Zebulun]] ^24

gave his offering:  one silver platter, the weight of which was a hundred and thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^25

one golden ladle of ten shekels, full of incense; ^26

one young bull, one ram, one male lamb a year old, for a burnt offering; ^27

one male goat for a sin offering; ^28

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old. This was the offering of [[people/Eliab|Eliab]] the son of [[people/Helon|Helon]]. ^29

On the fourth day [[people/Elizur|Elizur]] the son of [[people/Shedeur|Shedeur]], prince of the children of [[people/Reuben|Reuben]] ^30

gave his offering:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^31

one golden ladle of ten shekels, full of incense; ^32

one young bull, one ram, one male lamb a year old, for a burnt offering; ^33

one male goat for a sin offering; ^34

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old. This was the offering of [[people/Elizur|Elizur]] the son of [[people/Shedeur|Shedeur]]. ^35

On the fifth day [[people/Shelumiel|Shelumiel]] the son of [[people/Zurishaddai|Zurishaddai]], prince of the children of [[people/Simeon|Simeon]] ^36

gave his offering:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^37

one golden ladle of ten shekels, full of incense; ^38

one young bull, one ram, one male lamb a year old, for a burnt offering; ^39

one male goat for a sin offering; ^40

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old: this was the offering of [[people/Shelumiel|Shelumiel]] the son of [[people/Zurishaddai|Zurishaddai]]. ^41

On the sixth day, [[people/Eliasaph|Eliasaph]] the son of [[people/Deuel|Deuel]], prince of the children of [[people/Gad|Gad]] ^42

gave his offering:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^43

one golden ladle of ten shekels, full of incense; ^44

one young bull, one ram, one male lamb a year old, for a burnt offering; ^45

one male goat for a sin offering; ^46

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old. This was the offering of [[people/Eliasaph|Eliasaph]] the son of [[people/Deuel|Deuel]]. ^47

On the seventh day [[people/Elishama|Elishama]] the son of [[people/Ammihud|Ammihud]], prince of the children of [[people/Ephraim|Ephraim]] ^48

gave his offering:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^49

one golden ladle of ten shekels, full of incense; ^50

one young bull, one ram, one male lamb a year old, for a burnt offering; ^51

one male goat for a sin offering; ^52

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old. This was the offering of [[people/Elishama|Elishama]] the son of [[people/Ammihud|Ammihud]]. ^53

On the eighth day [[people/Gamaliel|Gamaliel]] the son of [[people/Pedahzur|Pedahzur]], prince of the children of [[people/Manasseh|Manasseh]] ^54

gave his offering:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^55

one golden ladle of ten shekels, full of incense; ^56

one young bull, one ram, one male lamb a year old, for a burnt offering; ^57

one male goat for a sin offering; ^58

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old. This was the offering of [[people/Gamaliel|Gamaliel]] the son of [[people/Pedahzur|Pedahzur]]. ^59

On the ninth day [[people/Abidan|Abidan]] the son of [[people/Gideoni|Gideoni]], prince of the children of [[people/Benjamin|Benjamin]] ^60

gave his offering:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^61

one golden ladle of ten shekels, full of incense; ^62

one young bull, one ram, one male lamb a year old, for a burnt offering; ^63

one male goat for a sin offering; ^64

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old. This was the offering of [[people/Abidan|Abidan]] the son of [[people/Gideoni|Gideoni]]. ^65

On the tenth day [[people/Ahiezer|Ahiezer]] the son of [[people/Ammishaddai|Ammishaddai]], prince of the children of [[people/Dan|Dan]] ^66

gave his offering:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^67

one golden ladle of ten shekels, full of incense; ^68

one young bull, one ram, one male lamb a year old, for a burnt offering; ^69

one male goat for a sin offering; ^70

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old. This was the offering of [[people/Ahiezer|Ahiezer]] the son of [[people/Ammishaddai|Ammishaddai]]. ^71

On the eleventh day [[people/Pagiel|Pagiel]] the son of [[people/Ochran|Ochran]], prince of the children of [[people/Asher|Asher]] ^72

gave his offering:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^73

one golden ladle of ten shekels, full of incense; ^74

one young bull, one ram, one male lamb a year old, for a burnt offering; ^75

one male goat for a sin offering; ^76

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old. This was the offering of [[people/Pagiel|Pagiel]] the son of [[people/Ochran|Ochran]]. ^77

On the twelfth day [[people/Ahira|Ahira]] the son of [[people/Enan|Enan]], prince of the children of [[people/Naphtali|Naphtali]] ^78

gave his offering:  one silver platter, the weight of which was one hundred thirty shekels, one silver bowl of seventy shekels, after the shekel of the sanctuary; both of them full of fine flour mixed with oil for a meal offering; ^79

one golden spoon of ten shekels, full of incense; ^80

one young bull, one ram, one male lamb a year old, for a burnt offering; ^81

one male goat for a sin offering; ^82

and for the sacrifice of peace offerings, two oxen, five rams, five male goats, and five male lambs a year old. This was the offering of [[people/Ahira|Ahira]] the son of [[people/Enan|Enan]]. ^83

This was the dedication of the altar, on the day when it was anointed, by the princes of Israel:  twelve silver platters, twelve silver bowls, twelve golden ladles; ^84

each silver platter weighing one hundred thirty shekels, and each bowl seventy; all the silver of the vessels two thousand four hundred shekels, after the shekel of the sanctuary; ^85

the twelve golden ladles, full of incense, weighing ten shekels apiece, after the shekel of the sanctuary; all the gold of the ladles weighed one hundred twenty shekels; ^86

all the oxen for the burnt offering twelve bulls, the rams twelve, the male lambs a year old twelve, and their meal offering; and the male goats for a sin offering twelve; ^87

and all the oxen for the sacrifice of peace offerings twenty-four bulls, the rams sixty, the male goats sixty, the male lambs a year old sixty.  This was the dedication of the altar, after it was anointed. ^88

When [[people/Moses|Moses]] went into the Tent of Meeting to speak with Yahweh, he heard his voice speaking to him from above the mercy seat that was on the ark of the Testimony, from between the two cherubim: and he spoke to him. ^89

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