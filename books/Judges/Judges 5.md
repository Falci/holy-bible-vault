---
type: chapter
book: Judges 
book_id: 7 
chapter: 5
verses: 31
---
# Judges 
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
Then [[people/Deborah_2|Deborah]] and [[people/Barak|Barak]] the son of [[people/Abinoam|Abinoam]] sang on that day, saying, ^1

Because the leaders took the lead in Israel, because the people offered themselves willingly, be blessed, Yahweh! ^2

Hear, you kings!  Give ear, you princes!  I, [even] I, will sing to Yahweh.  I will sing praise to Yahweh, the God of Israel. ^3

Yahweh, when you went forth out of Seir, when you marched out of the field of Edom, the earth trembled, the sky also dropped. Yes, the clouds dropped water. ^4

The mountains quaked at the presence of Yahweh, even Sinai, at the presence of Yahweh, the God of Israel. ^5

In the days of [[people/Shamgar|Shamgar]] the son of [[people/Anath|Anath]], in the days of [[people/Jael|Jael]], the highways were unoccupied.  The travelers walked through byways. ^6

The rulers ceased in Israel.  They ceased until I, [[people/Deborah_2|Deborah]], arose; Until I arose a mother in Israel. ^7

They chose new gods.  Then war was in the gates.  Was there a shield or spear seen among forty thousand in Israel? ^8

My heart is toward the governors of Israel, who offered themselves willingly among the people.  Bless Yahweh! ^9

Tell [of it], you who ride on white donkeys, you who sit on rich carpets, and you who walk by the way. ^10

Far from the noise of archers, in the places of drawing water, there they will rehearse the righteous acts of Yahweh, [Even] the righteous acts of his rule in Israel. Then the people of Yahweh went down to the gates. ^11

Awake, awake, [[people/Deborah_2|Deborah]]!  Awake, awake, utter a song! Arise, [[people/Barak|Barak]], and lead away your captives, you son of [[people/Abinoam|Abinoam]]. ^12

Then a remnant of the nobles [and] the people came down. Yahweh came down for me against the mighty. ^13

Those whose root is in Amalek came out of Ephraim, after you, Benjamin, among your peoples.  Governors come down out of Machir. Those who handle the marshal's staff came out of Zebulun. ^14

The princes of Issachar were with [[people/Deborah_2|Deborah]].  As was Issachar, so was [[people/Barak|Barak]].  They rushed into the valley at his feet. By the watercourses of Reuben, there were great resolves of heart. ^15

Why did you sit among the sheepfolds, To hear the whistling for the flocks?  At the watercourses of Reuben There were great searchings of heart. ^16

Gilead lived beyond the Jordan.  Why did Dan remain in ships? Asher sat still at the haven of the sea, and lived by his creeks. ^17

Zebulun was a people that jeopardized their lives to the deaths; Naphtali also, on the high places of the field. ^18

The kings came and fought, then the kings of Canaan fought at Taanach by the waters of Megiddo.  They took no plunder of silver. ^19

From the sky the stars fought.  From their courses, they fought against [[people/Sisera|Sisera]]. ^20

The river Kishon swept them away, that ancient river, the river Kishon.  My soul, march on with strength. ^21

Then the horse hoofs stamped because of the prancings, the prancings of their strong ones. ^22

Curse Meroz, said the angel of Yahweh.  Curse bitterly its inhabitants, because they didn't come to help Yahweh, to help Yahweh against the mighty. ^23

[[people/Jael|Jael]] shall be blessed above women, the wife of [[people/Heber_2|Heber]] the Kenite; blessed shall she be above women in the tent. ^24

He asked for water.  She gave him milk.  She brought him butter in a lordly dish. ^25

She put her hand to the tent peg, and her right hand to the workmen's hammer.  With the hammer she struck [[people/Sisera|Sisera]]. She struck through his head.  Yes, she pierced and struck through his temples. ^26

At her feet he bowed, he fell, he lay.  At her feet he bowed, he fell.  Where he bowed, there he fell down dead. ^27

Through the window she looked out, and cried:  [[people/Sisera|Sisera]]'s mother looked through the lattice.  Why is his chariot so long in coming? Why do the wheels of his chariots wait? ^28

Her wise ladies answered her, Yes, she returned answer to herself, ^29

Have they not found, have they not divided the spoil?  A lady, two ladies to every man; to [[people/Sisera|Sisera]] a spoil of dyed garments, A spoil of dyed garments embroidered, Of dyed garments embroidered on both sides, on the necks of the spoil? ^30

So let all your enemies perish, Yahweh, but let those who love him be as the sun when it rises forth in its strength. The land had rest forty years. ^31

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