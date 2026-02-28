---
type: chapter
book: Exodus 
book_id: 2 
chapter: 6
verses: 30
---
# Exodus 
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
## Chapter 6
Yahweh said to [[people/Moses|Moses]], "Now you shall see what I will do to [[people/Pharaoh_4|Pharaoh]], for by a strong hand he shall let them go, and by a strong hand he shall drive them out of his land." ^1

[[people/YHVH|God]] spoke to [[people/Moses|Moses]], and said to him, "I am Yahweh; ^2

and I appeared to [[people/Abram|Abraham]], to [[people/Isaac|Isaac]], and to [[people/Jacob|Jacob]], as [[people/YHVH|God Almighty]]; but by my name Yahweh I was not known to them. ^3

I have also established my covenant with them, to give them the land of Canaan, the land of their travels, in which they lived as aliens. ^4

Moreover I have heard the groaning of the children of [[people/Jacob|Israel]], whom the Egyptians keep in bondage, and I have remembered my covenant. ^5

Therefore tell the children of [[people/Jacob|Israel]], 'I am Yahweh, and I will bring you out from under the burdens of the Egyptians, and I will rid you out of their bondage, and I will redeem you with an outstretched arm, and with great judgments: ^6

and I will take you to me for a people, and I will be to you a [[people/YHVH|God]]; and you shall know that I am Yahweh your God, who brings you out from under the burdens of the Egyptians. ^7

I will bring you into the land which I swore to give to [[people/Abram|Abraham]], to [[people/Isaac|Isaac]], and to [[people/Jacob|Jacob]]; and I will give it to you for a heritage: I am Yahweh.'" ^8

[[people/Moses|Moses]] spoke so to the children of [[people/Jacob|Israel]], but they didn't listen to Moses for anguish of spirit, and for cruel bondage. ^9

Yahweh spoke to [[people/Moses|Moses]], saying, ^10

"Go in, speak to [[people/Pharaoh_4|Pharaoh]] king of Egypt, that he let the children of [[people/Jacob|Israel]] go out of his land." ^11

[[people/Moses|Moses]] spoke before Yahweh, saying, "Behold, the children of [[people/Jacob|Israel]] haven't listened to me.  How then shall [[people/Pharaoh_4|Pharaoh]] listen to me, who am of uncircumcised lips?" ^12

Yahweh spoke to [[people/Moses|Moses]] and to [[people/Aaron|Aaron]], and gave them a charge to the children of [[people/Jacob|Israel]], and to [[people/Pharaoh_4|Pharaoh]] king of Egypt, to bring the children of Israel out of the land of Egypt. ^13

These are the heads of their fathers' houses.  The sons of [[people/Reuben|Reuben]] the firstborn of [[people/Jacob|Israel]]:  [[people/Hanoch_2|Hanoch]], and [[people/Pallu|Pallu]], [[people/Hezron|Hezron]], and [[people/Carmi|Carmi]]; these are the families of Reuben. ^14

The sons of [[people/Simeon|Simeon]]:  [[people/Jemuel|Jemuel]], and [[people/Jamin|Jamin]], and [[people/Ohad|Ohad]], and [[people/Jachin|Jachin]], and [[people/Zohar_2|Zohar]], and [[people/Shaul_2|Shaul]] the son of a Canaanite woman; these are the families of Simeon. ^15

These are the names of the sons of [[people/Levi|Levi]] according to their generations:  [[people/Gershon|Gershon]], and [[people/Kohath|Kohath]], and [[people/Merari|Merari]]; and the years of the life of Levi were one hundred thirty-seven years. ^16

The sons of [[people/Gershon|Gershon]]:  [[people/Libni|Libni]] and [[people/Shimei|Shimei]], according to their families. ^17

The sons of [[people/Kohath|Kohath]]:  [[people/Amram|Amram]], and [[people/Izhar|Izhar]], and [[people/Hebron|Hebron]], and [[people/Uzziel|Uzziel]]; and the years of the life of Kohath were one hundred thirty-three years. ^18

The sons of [[people/Merari|Merari]]:  [[people/Mahli|Mahli]] and [[people/Mushi|Mushi]].  These are the families of the Levites according to their generations. ^19

[[people/Amram|Amram]] took [[people/Jochebed|Jochebed]] his father's sister to himself as wife; and she bore him [[people/Aaron|Aaron]] and [[people/Moses|Moses]]:  and the years of the life of Amram were a hundred and thirty-seven years. ^20

The sons of [[people/Izhar|Izhar]]:  [[people/Korah_3|Korah]], and [[people/Nepheg|Nepheg]], and [[people/Zichri|Zichri]]. ^21

The sons of [[people/Uzziel|Uzziel]]:  [[people/Mishael|Mishael]], and [[people/Elzaphan|Elzaphan]], and [[people/Sithri|Sithri]]. ^22

[[people/Aaron|Aaron]] took [[people/Elisheba|Elisheba]], the daughter of [[people/Amminadab|Amminadab]], the sister of [[people/Nahshon|Nahshon]], as his wife; and she bore him [[people/Nadab|Nadab]] and [[people/Abihu|Abihu]], [[people/Eleazar|Eleazar]] and [[people/Ithamar|Ithamar]]. ^23

The sons of [[people/Korah_3|Korah]]:  [[people/Assir|Assir]], and [[people/Elkanah|Elkanah]], and [[people/Abiasaph|Abiasaph]]; these are the families of the Korahites. ^24

[[people/Eleazar|Eleazar]] [[people/Aaron|Aaron]]'s son took one of the daughters of [[people/Putiel|Putiel]] as his wife; and she bore him [[people/Phinehas|Phinehas]].  These are the heads of the fathers' houses of the Levites according to their families. ^25

These are that [[people/Aaron|Aaron]] and [[people/Moses|Moses]], to whom Yahweh said, "Bring out the children of [[people/Jacob|Israel]] from the land of Egypt according to their armies." ^26

These are those who spoke to [[people/Pharaoh_4|Pharaoh]] king of Egypt, to bring out the children of [[people/Jacob|Israel]] from Egypt. These are that [[people/Moses|Moses]] and [[people/Aaron|Aaron]]. ^27

It happened on the day when Yahweh spoke to [[people/Moses|Moses]] in the land of Egypt, ^28

that Yahweh spoke to [[people/Moses|Moses]], saying, "I am Yahweh. Speak to [[people/Pharaoh_4|Pharaoh]] king of Egypt all that I speak to you." ^29

[[people/Moses|Moses]] said before Yahweh, "Behold, I am of uncircumcised lips, and how shall [[people/Pharaoh_4|Pharaoh]] listen to me?" ^30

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