---
type: chapter
book: Joshua 
book_id: 6 
chapter: 24
verses: 33
---
# Joshua 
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
[[people/Joshua|Joshua]] gathered all the tribes of Israel to Shechem, and called for the elders of Israel, and for their heads, and for their judges, and for their officers; and they presented themselves before [[people/YHVH|God]]. ^1

[[people/Joshua|Joshua]] said to all the people, Thus says Yahweh, the God of Israel, Your fathers lived of old time beyond the River, even [[people/Terah|Terah]], the father of Abraham, and the father of [[people/Nahor_2|Nahor]]: and they served other gods. ^2

I took your father [[people/Abram|Abraham]] from beyond the River, and led him throughout all the land of Canaan, and multiplied his seed, and gave him [[people/Isaac|Isaac]]. ^3

I gave to [[people/Isaac|Isaac]] [[people/Jacob|Jacob]] and [[people/Esau|Esau]]:  and I gave to Esau Mount Seir, to possess it:  and Jacob and his children went down into Egypt. ^4

I sent [[people/Moses|Moses]] and [[people/Aaron|Aaron]], and I plagued Egypt, according to that which I did in the midst of it:  and afterward I brought you out. ^5

I brought your fathers out of Egypt:  and you came to the sea; and the Egyptians pursued after your fathers with chariots and with horsemen to the Red Sea{or, Sea of Reeds}. ^6

When they cried out to Yahweh, he put darkness between you and the Egyptians, and brought the sea on them, and covered them; and your eyes saw what I did in Egypt: and you lived in the wilderness many days. ^7

I brought you into the land of the Amorites, that lived beyond the Jordan:  and they fought with you; and I gave them into your hand, and you possessed their land; and I destroyed them from before you. ^8

Then [[people/Balak|Balak]] the son of [[people/Zippor|Zippor]], king of Moab, arose and fought against Israel:  and he sent and called [[people/Balaam|Balaam]] the son of [[people/Beor_2|Beor]] to curse you; ^9

but I would not listen to [[people/Balaam|Balaam]]; therefore he blessed you still: so I delivered you out of his hand. ^10

You went over the Jordan, and came to Jericho:  and the men of Jericho fought against you, the Amorite, and the Perizzite, and the Canaanite, and the Hittite, and the Girgashite, the Hivite, and the Jebusite; and I delivered them into your hand. ^11

I sent the hornet before you, which drove them out from before you, even the two kings of the Amorites; not with your sword, nor with your bow. ^12

I gave you a land whereon you had not labored, and cities which you didn't build, and you dwell therein; of vineyards and olive groves which you didn't plant do you eat. ^13

Now therefore fear Yahweh, and serve him in sincerity and in truth; and put away the gods which your fathers served beyond the River, and in Egypt; and serve you Yahweh. ^14

If it seem evil to you to serve Yahweh, choose you this day whom you will serve; whether the gods which your fathers served that were beyond the River, or the gods of the Amorites, in whose land you dwell:  but as for me and my house, we will serve Yahweh. ^15

The people answered, Far be it from us that we should forsake Yahweh, to serve other gods; ^16

for Yahweh our God, he it is who brought us and our fathers up out of the land of Egypt, from the house of bondage, and who did those great signs in our sight, and preserved us in all the way in which we went, and among all the peoples through the midst of whom we passed; ^17

and Yahweh drove out from before us all the peoples, even the Amorites who lived in the land:  therefore we also will serve Yahweh; for he is our [[people/YHVH|God]]. ^18

[[people/Joshua|Joshua]] said to the people, You can't serve Yahweh; for he is a holy [[people/YHVH|God]]; he is a jealous [[people/YHVH|God]]; he will not forgive your disobedience nor your sins. ^19

If you forsake Yahweh, and serve foreign gods, then he will turn and do you evil, and consume you, after that he has done you good. ^20

The people said to [[people/Joshua|Joshua]], No; but we will serve Yahweh. ^21

[[people/Joshua|Joshua]] said to the people, You are witnesses against yourselves that you have chosen you Yahweh, to serve him. They said, We are witnesses. ^22

Now therefore put away, [said he], the foreign gods which are among you, and incline your heart to Yahweh, the God of Israel. ^23

The people said to [[people/Joshua|Joshua]], Yahweh our God will we serve, and to his voice will we listen. ^24

So [[people/Joshua|Joshua]] made a covenant with the people that day, and set them a statute and an ordinance in Shechem. ^25

[[people/Joshua|Joshua]] wrote these words in the book of the law of [[people/YHVH|God]]; and he took a great stone, and set it up there under the oak that was by the sanctuary of Yahweh. ^26

[[people/Joshua|Joshua]] said to all the people, Behold, this stone shall be a witness against us; for it has heard all the words of Yahweh which he spoke to us:  it shall be therefore a witness against you, lest you deny your [[people/YHVH|God]]. ^27

So [[people/Joshua|Joshua]] sent the people away, every man to his inheritance. ^28

It happened after these things, that [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]], the servant of Yahweh, died, being one hundred ten years old. ^29

They buried him in the border of his inheritance in Timnathserah, which is in the hill country of Ephraim, on the north of the mountain of Gaash. ^30

Israel served Yahweh all the days of [[people/Joshua|Joshua]], and all the days of the elders who outlived Joshua, and had known all the work of Yahweh, that he had worked for Israel. ^31

The bones of [[people/Joseph|Joseph]], which the children of [[people/Jacob|Israel]] brought up out of Egypt, buried they in [[people/Shechem|Shechem]], in the parcel of ground which [[people/Jacob|Jacob]] bought of the sons of [[people/Hamor|Hamor]] the father of Shechem for a hundred pieces of money: and they became the inheritance of the children of Joseph. ^32

[[people/Eleazar|Eleazar]] the son of [[people/Aaron|Aaron]] died; and they buried him in the hill of [[people/Phinehas|Phinehas]] his son, which was given him in the hill country of Ephraim. ^33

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