---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 1
verses: 54
---
# 1 Chronicles 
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
[[people/Adam|Adam]], [[people/Seth|Seth]], [[people/Enosh|Enosh]], ^1

[[people/Kenan|Kenan]], [[people/Mahalalel|Mahalalel]], [[people/Jared|Jared]], ^2

[[people/Enoch_2|Enoch]], [[people/Methuselah|Methuselah]], [[people/Lamech_2|Lamech]], ^3

[[people/Noah|Noah]], [[people/Shem|Shem]], [[people/Ham|Ham]], and [[people/Japheth|Japheth]]. ^4

The sons of [[people/Japheth|Japheth]]:  [[people/Gomer|Gomer]], and [[people/Magog|Magog]], and [[people/Madai|Madai]], and [[people/Javan|Javan]], and [[people/Tubal|Tubal]], and [[people/Meshech|Meshech]], and [[people/Tiras|Tiras]]. ^5

The sons of [[people/Gomer|Gomer]]:  [[people/Ashkenaz|Ashkenaz]], and [[people/Riphath|Diphath]], and [[people/Togarmah|Togarmah]]. ^6

The sons of [[people/Javan|Javan]]:  [[people/Elishah|Elishah]], and [[people/Tarshish|Tarshish]], [[people/Kittim|Kittim]], and [[people/Dodanim|Rodanim]]. ^7

The sons of [[people/Ham|Ham]]:  [[people/Cush|Cush]], and [[people/Mizraim|Mizraim]], [[people/Put|Put]], and [[people/Canaan|Canaan]]. ^8

The sons of [[people/Cush|Cush]]:  [[people/Seba|Seba]], and [[people/Havilah|Havilah]], and Sabta, and Raama, and [[people/Sabteca|Sabteca]].  The sons of [[people/Raamah|Raamah]]:  [[people/Sheba|Sheba]], and [[people/Dedan|Dedan]]. ^9

[[people/Cush|Cush]] became the father of [[people/Nimrod|Nimrod]]; he began to be a mighty one in the earth. ^10

[[people/Mizraim|Mizraim]] became the father of Ludim, and Anamim, and Lehabim, and Naphtuhim, ^11

and Pathrusim, and Casluhim (from whence came the Philistines), and Caphtorim. ^12

[[people/Canaan|Canaan]] became the father of [[people/Sidon|Sidon]] his firstborn, and [[people/Heth|Heth]], ^13

and the Jebusite, and the Amorite, and the Girgashite, ^14

and the Hivite, and the Arkite, and the Sinite, ^15

and the Arvadite, and the Zemarite, and the Hamathite. ^16

The sons of [[people/Shem|Shem]]:  [[people/Elam|Elam]], and [[people/Asshur|Asshur]], and [[people/Arpachshad|Arpachshad]], and [[people/Lud_2|Lud]], and [[people/Aram|Aram]], and [[people/Uz|Uz]], and [[people/Hul|Hul]], and [[people/Gether|Gether]], and [[people/Mash|Meshech]]. ^17

[[people/Arpachshad|Arpachshad]] became the father of [[people/Shelah|Shelah]], and Shelah became the father of [[people/Eber|Eber]]. ^18

To [[people/Eber|Eber]] were born two sons:  the name of the one was [[people/Peleg|Peleg]]; for in his days the earth was divided; and his brother's name was [[people/Joktan|Joktan]]. ^19

[[people/Joktan|Joktan]] became the father of [[people/Almodad|Almodad]], and [[people/Sheleph|Sheleph]], and [[people/Hazarmaveth|Hazarmaveth]], and [[people/Jerah|Jerah]], ^20

and [[people/Hadoram|Hadoram]], and [[people/Uzal|Uzal]], and [[people/Diklah|Diklah]], ^21

and [[people/Obal|Ebal]], and [[people/Abimael|Abimael]], and [[people/Sheba_2|Sheba]], ^22

and [[people/Ophir|Ophir]], and [[people/Havilah_2|Havilah]], and [[people/Jobab|Jobab]].  All these were the sons of [[people/Joktan|Joktan]]. ^23

[[people/Shem|Shem]], [[people/Arpachshad|Arpachshad]], [[people/Shelah|Shelah]], ^24

[[people/Eber|Eber]], [[people/Peleg|Peleg]], [[people/Reu|Reu]], ^25

[[people/Serug|Serug]], [[people/Nahor|Nahor]], [[people/Terah|Terah]], ^26

[[people/Abram|Abram]] (the same is [[people/Abram|Abraham]]). ^27

The sons of [[people/Abram|Abraham]]:  [[people/Isaac|Isaac]], and [[people/Ishmael|Ishmael]]. ^28

These are their generations:  the firstborn of [[people/Ishmael|Ishmael]], [[people/Nebaioth|Nebaioth]]; then [[people/Kedar|Kedar]], and [[people/Adbeel|Adbeel]], and [[people/Mibsam|Mibsam]], ^29

[[people/Mishma|Mishma]], and [[people/Dumah|Dumah]], [[people/Massa|Massa]], [[people/Hadad|Hadad]], and [[people/Tema|Tema]], ^30

[[people/Jetur|Jetur]], [[people/Naphish|Naphish]], and [[people/Kedemah|Kedemah]].  These are the sons of [[people/Ishmael|Ishmael]]. ^31

The sons of [[people/Keturah|Keturah]], [[people/Abram|Abraham]]'s concubine:  she bore [[people/Zimran|Zimran]], and [[people/Jokshan|Jokshan]], and [[people/Medan|Medan]], and [[people/Midian|Midian]], and [[people/Ishbak|Ishbak]], and [[people/Shuah|Shuah]]. The sons of Jokshan:  [[people/Sheba_3|Sheba]], and [[people/Dedan_2|Dedan]]. ^32

The sons of [[people/Midian|Midian]]:  [[people/Ephah|Ephah]], and [[people/Epher|Epher]], and [[people/Hanoch|Hanoch]], and [[people/Abida|Abida]], and [[people/Eldaah|Eldaah]].  All these were the sons of [[people/Keturah|Keturah]]. ^33

[[people/Abram|Abraham]] became the father of [[people/Isaac|Isaac]].  The sons of Isaac:  [[people/Esau|Esau]], and [[people/Jacob|Israel]]. ^34

The sons of [[people/Esau|Esau]]:  [[people/Eliphaz|Eliphaz]], [[people/Reuel|Reuel]], and [[people/Jeush|Jeush]], and [[people/Jalam|Jalam]], and [[people/Korah|Korah]]. ^35

The sons of [[people/Eliphaz|Eliphaz]]:  [[people/Teman|Teman]], and [[people/Omar|Omar]], [[people/Zepho|Zephi]], and [[people/Gatam|Gatam]], [[people/Kenaz|Kenaz]], and [[people/Timna|Timna]], and [[people/Amalek|Amalek]]. ^36

The sons of [[people/Reuel|Reuel]]:  [[people/Nahath|Nahath]], [[people/Zerah|Zerah]], [[people/Shammah|Shammah]], and [[people/Mizzah|Mizzah]]. ^37

The sons of [[people/Seir|Seir]]:  [[people/Lotan|Lotan]], and [[people/Shobal|Shobal]], and [[people/Zibeon_2|Zibeon]], and [[people/Anah|Anah]], and [[people/Dishon|Dishon]], and [[people/Ezer|Ezer]], and [[people/Dishan|Dishan]]. ^38

The sons of [[people/Lotan|Lotan]]:  [[people/Hori|Hori]], and [[people/Hemam|Homam]]; and [[people/Timna|Timna]] was Lotan's sister. ^39

The sons of [[people/Shobal|Shobal]]:  [[people/Alvan|Alian]], and [[people/Manahath|Manahath]], and [[people/Ebal|Ebal]], Shephi, and [[people/Onam|Onam]]. The sons of [[people/Zibeon_2|Zibeon]]:  [[people/Aiah|Aiah]], and [[people/Beeri|Anah]]. ^40

The sons of [[people/Anah|Anah]]:  [[people/Dishon|Dishon]].  The sons of Dishon:  [[people/Hemdan|Hamran]], and [[people/Eshban|Eshban]], and [[people/Ithran|Ithran]], and [[people/Cheran|Cheran]]. ^41

The sons of [[people/Ezer|Ezer]]:  [[people/Bilhan|Bilhan]], and [[people/Zaavan|Zaavan]], [[people/Akan|Jaakan]].  The sons of [[people/Dishan|Dishan]]:  [[people/Uz_3|Uz]], and [[people/Aran|Aran]]. ^42

Now these are the kings who reigned in the land of Edom, before there resigned any king over the children of Israel:  [[people/Bela|Bela]] the son of [[people/Beor|Beor]]; and the name of his city was Dinhabah. ^43

[[people/Bela|Bela]] died, and [[people/Jobab_2|Jobab]] the son of [[people/Zerah_2|Zerah]] of Bozrah reigned in his place. ^44

[[people/Jobab_2|Jobab]] died, and [[people/Husham|Husham]] of the land of the Temanites reigned in his place. ^45

[[people/Husham|Husham]] died, and [[people/Hadad_2|Hadad]] the son of [[people/Bedad|Bedad]], who struck Midian in the field of Moab, reigned in his place; and the name of his city was Avith. ^46

[[people/Hadad_2|Hadad]] died, and [[people/Samlah|Samlah]] of Masrekah reigned in his place. ^47

[[people/Samlah|Samlah]] died, and [[people/Shaul|Shaul]] of Rehoboth by the River reigned in his place. ^48

[[people/Shaul|Shaul]] died, and Baal Hanan the son of [[people/Achbor|Achbor]] reigned in his place. ^49

Baal Hanan died, and [[people/Hadar|Hadad]] reigned in his place; and the name of his city was Pai:  and his wife's name was [[people/Mehetabel|Mehetabel]], the daughter of [[people/Matred|Matred]], the daughter of [[people/Mezahab|Mezahab]]. ^50

[[people/Hadar|Hadad]] died.  The chiefs of Edom were:  chief [[people/Timna_2|Timna]], chief [[people/Alvah|Aliah]], chief [[people/Jetheth|Jetheth]], ^51

chief [[people/Oholibamah|Oholibamah]], chief [[people/Elah|Elah]], chief [[people/Pinon|Pinon]], ^52

chief [[people/Kenaz|Kenaz]], chief [[people/Teman|Teman]], chief [[people/Mibzar|Mibzar]], ^53

chief [[people/Magdiel|Magdiel]], chief [[people/Iram|Iram]].  These are the chiefs of Edom. ^54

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