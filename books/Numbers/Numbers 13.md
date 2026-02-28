---
type: chapter
book: Numbers 
book_id: 4 
chapter: 13
verses: 33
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
## Chapter 13
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

Send you men, that they may spy out the land of Canaan, which I give to the children of [[people/Jacob|Israel]]:  of every tribe of their fathers shall you send a man, everyone a prince among them. ^2

[[people/Moses|Moses]] sent them from the wilderness of Paran according to the commandment of Yahweh:  all of them men who were heads of the children of [[people/Jacob|Israel]]. ^3

These were their names:  Of the tribe of [[people/Reuben|Reuben]], [[people/Shammua|Shammua]] the son of [[people/Zaccur|Zaccur]]. ^4

Of the tribe of [[people/Simeon|Simeon]], [[people/Shaphat|Shaphat]] the son of [[people/Hori_2|Hori]]. ^5

Of the tribe of [[people/Judah|Judah]], [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]]. ^6

Of the tribe of [[people/Issachar|Issachar]], [[people/Igal|Igal]] the son of [[people/Joseph_2|Joseph]]. ^7

Of the tribe of [[people/Ephraim|Ephraim]], [[people/Joshua|Hoshea]] the son of [[people/Nun|Nun]]. ^8

Of the tribe of [[people/Benjamin|Benjamin]], [[people/Palti|Palti]] the son of [[people/Raphu|Raphu]]. ^9

Of the tribe of [[people/Zebulun|Zebulun]], [[people/Gaddiel|Gaddiel]] the son of [[people/Sodi|Sodi]]. ^10

Of the tribe of [[people/Joseph|Joseph]], [namely], of the tribe of [[people/Manasseh|Manasseh]], [[people/Gaddi|Gaddi]] the son of [[people/Susi|Susi]]. ^11

Of the tribe of [[people/Dan|Dan]], [[people/Ammiel|Ammiel]] the son of [[people/Gemalli|Gemalli]]. ^12

Of the tribe of [[people/Asher|Asher]], [[people/Sethur|Sethur]] the son of [[people/Michael|Michael]]. ^13

Of the tribe of [[people/Naphtali|Naphtali]], [[people/Nahbi|Nahbi]] the son of [[people/Vophsi|Vophsi]]. ^14

Of the tribe of [[people/Gad|Gad]], [[people/Geuel|Geuel]] the son of [[people/Machi|Machi]]. ^15

These are the names of the men who [[people/Moses|Moses]] sent to spy out the land. Moses called [[people/Joshua|Hoshea]] the son of [[people/Nun|Nun]] [[people/Joshua|Joshua]]. ^16

[[people/Moses|Moses]] sent them to spy out the land of Canaan, and said to them, Go up this way by the South, and go up into the hill country: ^17

and see the land, what it is; and the people who dwell therein, whether they are strong or weak, whether they are few or many; ^18

and what the land is that they dwell in, whether it is good or bad; and what cities they are that they dwell in, whether in camps, or in strongholds; ^19

and what the land is, whether it is fat or lean, whether there is wood therein, or not.  Be of good courage, and bring of the fruit of the land.  Now the time was the time of the first-ripe grapes. ^20

So they went up, and spied out the land from the wilderness of Zin to Rehob, to the entrance of Hamath. ^21

They went up by the South, and came to Hebron; and [[people/Ahiman|Ahiman]], [[people/Sheshai|Sheshai]], and [[people/Talmai|Talmai]], the children of [[people/Anak|Anak]], were there. (Now Hebron was built seven years before Zoan in Egypt.) ^22

They came to the valley of Eshcol, and cut down from there a branch with one cluster of grapes, and they bore it on a staff between two; [they brought] also of the pomegranates, and of the figs. ^23

That place was called the valley of Eshcol, because of the cluster which the children of [[people/Jacob|Israel]] cut down from there. ^24

They returned from spying out the land at the end of forty days. ^25

They went and came to [[people/Moses|Moses]], and to [[people/Aaron|Aaron]], and to all the congregation of the children of [[people/Jacob|Israel]], to the wilderness of Paran, to Kadesh; and brought back word to them, and to all the congregation, and shown them the fruit of the land. ^26

They told him, and said, We came to the land where you sent us; and surely it flows with milk and honey; and this is the fruit of it. ^27

However the people who dwell in the land are strong, and the cities are fortified, [and] very great: and moreover we saw the children of [[people/Anak|Anak]] there. ^28

[[people/Amalek|Amalek]] dwells in the land of the South:  and the Hittite, and the Jebusite, and the Amorite, dwell in the hill country; and the Canaanite dwells by the sea, and along by the side of the Jordan. ^29

[[people/Caleb|Caleb]] stilled the people before [[people/Moses|Moses]], and said, Let us go up at once, and possess it; for we are well able to overcome it. ^30

But the men who went up with him said, We aren't able to go up against the people; for they are stronger than we. ^31

They brought up an evil report of the land which they had spied out to the children of [[people/Jacob|Israel]], saying, The land, through which we have gone to spy it out, is a land that eats up the inhabitants of it; and all the people who we saw in it are men of great stature. ^32

There we saw the Nephilim, the sons of [[people/Anak|Anak]], who come of the Nephilim:  and we were in our own sight as grasshoppers, and so we were in their sight. ^33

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