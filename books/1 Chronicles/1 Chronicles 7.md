---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 7
verses: 40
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
## Chapter 7
Of the sons of [[people/Issachar|Issachar]]:  [[people/Tola|Tola]], and [[people/Puvvah|Puah]], [[people/Iob|Jashub]], and [[people/Shimron|Shimron]], four. ^1

The sons of [[people/Tola|Tola]]:  [[people/Uzzi_2|Uzzi]], and [[people/Rephaiah_3|Rephaiah]], and [[people/Jeriel|Jeriel]], and [[people/Jahmai|Jahmai]], and [[people/Ibsam|Ibsam]], and Shemuel, heads of their fathers' houses, [to wit], of Tola; mighty men of valor in their generations:  their number in the days of [[people/David|David]] was twenty-two thousand six hundred. ^2

The sons of [[people/Uzzi_2|Uzzi]]:  [[people/Izrahiah|Izrahiah]].  The sons of Izrahiah:  [[people/Michael_4|Michael]], and [[people/Obadiah_3|Obadiah]], and [[people/Joel_5|Joel]], [[people/Isshiah|Isshiah]], five; all of them chief men. ^3

With them, by their generations, after their fathers' houses, were bands of the army for war, thirty-six thousand; for they had many wives and sons. ^4

Their brothers among all the families of [[people/Issachar|Issachar]], mighty men of valor, reckoned in all by genealogy, were eighty-seven thousand. ^5

[The sons of] [[people/Benjamin|Benjamin]]:  [[people/Bela_2|Bela]], and [[people/Becher|Becher]], and [[people/Ashbel|Jediael]], three. ^6

The sons of [[people/Bela_2|Bela]]:  [[people/Ezbon_2|Ezbon]], and [[people/Uzzi_3|Uzzi]], and [[people/Uzziel_3|Uzziel]], and [[people/Jerimoth|Jerimoth]], and [[people/Iri|Iri]], five; heads of fathers' houses, mighty men of valor; and they were reckoned by genealogy twenty-two thousand thirty-four. ^7

The sons of [[people/Becher|Becher]]:  [[people/Zemirah|Zemirah]], and [[people/Joash_6|Joash]], and [[people/Eliezer_3|Eliezer]], and [[people/Elioenai_3|Elioenai]], and [[people/Omri_2|Omri]], and [[people/Jeremoth|Jeremoth]], and [[people/Abijah_4|Abijah]], and [[people/Anathoth|Anathoth]], and [[people/Alemeth|Alemeth]]. All these were the sons of Becher. ^8

They were reckoned by genealogy, after their generations, heads of their fathers' houses, mighty men of valor, twenty thousand two hundred. ^9

The sons of [[people/Ashbel|Jediael]]:  [[people/Bilhan_2|Bilhan]].  The sons of Bilhan: [[people/Jeush_2|Jeush]], and [[people/Benjamin_2|Benjamin]], and [[people/Ehud_2|Ehud]], and [[people/Chenaanah_2|Chenaanah]], and [[people/Zethan|Zethan]], and [[people/Tarshish_2|Tarshish]], and [[people/Ahishahar|Ahishahar]]. ^10

All these were sons of [[people/Ashbel|Jediael]], according to the heads of their fathers' [houses], mighty men of valor, seventeen thousand and two hundred, who were able to go forth in the army for war. ^11

[[people/Muppim|Shuppim]] also, and [[people/Huppim|Huppim]], the sons of [[people/Iri|Ir]], [[people/Hushim_2|Hushim]], the sons of [[people/Ehi|Aher]]. ^12

The sons of [[people/Naphtali|Naphtali]]:  [[people/Jahzeel|Jahziel]], and [[people/Guni|Guni]], and [[people/Jezer|Jezer]], and [[people/Shillem|Shallum]], the sons of [[people/Bilhah|Bilhah]]. ^13

The sons of [[people/Manasseh|Manasseh]]:  [[people/Asriel_2|Asriel]], whom his concubine the Aramitess bore: she bore [[people/Machir|Machir]] the father of [[people/Gilead|Gilead]]: ^14

and [[people/Machir|Machir]] took a wife of [[people/Huppim|Huppim]] and [[people/Muppim|Shuppim]], whose sister's name was [[people/Maacah_5|Maacah]]; and the name of the second was [[people/Zelophehad_2|Zelophehad]]: and Zelophehad had daughters. ^15

[[people/Maacah_5|Maacah]] the wife of [[people/Machir|Machir]] bore a son, and she named him [[people/Peresh|Peresh]]; and the name of his brother was [[people/Sheresh|Sheresh]]; and his sons were [[people/Ulam|Ulam]] and [[people/Rakem|Rakem]]. ^16

The sons of [[people/Ulam|Ulam]]:  [[people/Bedan|Bedan]].  These were the sons of [[people/Gilead|Gilead]] the son of [[people/Machir|Machir]], the son of [[people/Manasseh|Manasseh]]. ^17

His sister [[people/Hammolecheth|Hammolecheth]] bore [[people/Ishhod|Ishhod]], and [[people/Abiezer_2|Abiezer]], and [[people/Mahlah_2|Mahlah]]. ^18

The sons of [[people/Shemida|Shemida]] were [[people/Ahian|Ahian]], and [[people/Shechem_3|Shechem]], and Likhi, and [[people/Aniam|Aniam]]. ^19

The sons of [[people/Ephraim|Ephraim]]:  [[people/Shuthelah|Shuthelah]], and [[people/Becher_2|Bered]] his son, and [[people/Tahath_2|Tahath]] his son, and [[people/Eleadah|Eleadah]] his son, and [[people/Tahath_3|Tahath]] his son, ^20

and [[people/Zabad_2|Zabad]] his son, and [[people/Shuthelah_2|Shuthelah]] his son, and [[people/Ezer_3|Ezer]], and [[people/Elead|Elead]], whom the men of Gath who were born in the land killed, because they came down to take away their livestock. ^21

[[people/Ephraim|Ephraim]] their father mourned many days, and his brothers came to comfort him. ^22

He went in to his wife, and she conceived, and bore a son, and he named him [[people/Beriah_2|Beriah]], because it went evil with his house. ^23

His daughter was [[people/Sheerah|Sheerah]], who built Beth Horon the lower and the upper, and Uzzen Sheerah. ^24

[[people/Rephah|Rephah]] was his son, and [[people/Resheph|Resheph]], and [[people/Telah|Telah]] his son, and [[people/Tahan|Tahan]] his son, ^25

[[people/Ladan|Ladan]] his son, [[people/Ammihud|Ammihud]] his son, [[people/Elishama|Elishama]] his son, ^26

Nun his son, Joshua his son. ^27

Their possessions and habitations were Bethel and the towns of it, and eastward Naaran, and westward Gezer, with the towns of it; Shechem also and the towns of it, to Azzah and the towns of it; ^28

and by the borders of the children of [[people/Manasseh|Manasseh]], Beth Shean and its towns, Taanach and its towns, Megiddo and its towns, Dor and its towns.  In these lived the children of [[people/Joseph|Joseph]] the son of [[people/Jacob|Israel]]. ^29

The sons of [[people/Asher|Asher]]:  [[people/Imnah|Imnah]], and [[people/Ishvah|Ishvah]], and [[people/Ishvi|Ishvi]], and [[people/Beriah|Beriah]], and [[people/Serah|Serah]] their sister. ^30

The sons of [[people/Beriah|Beriah]]:  [[people/Heber|Heber]], and [[people/Malchiel|Malchiel]], who was the father of [[people/Birzaith|Birzaith]]. ^31

[[people/Heber|Heber]] became the father of [[people/Japhlet|Japhlet]], and [[people/Shomer_2|Shomer]], and [[people/Hotham|Hotham]], and [[people/Shua_2|Shua]] their sister. ^32

The sons of [[people/Japhlet|Japhlet]]:  [[people/Pasach|Pasach]], and [[people/Bimhal|Bimhal]], and [[people/Ashvath|Ashvath]]. These are the children of Japhlet. ^33

The sons of [[people/Shomer_2|Shemer]]:  [[people/Ahi_2|Ahi]], and [[people/Rohgah|Rohgah]], [[people/Jehubbah|Jehubbah]], and [[people/Aram_3|Aram]]. ^34

The sons of [[people/Hotham|Helem]] his brother:  [[people/Zophah|Zophah]], and [[people/Imna|Imna]], and [[people/Shelesh|Shelesh]], and [[people/Amal|Amal]]. ^35

The sons of [[people/Zophah|Zophah]]:  [[people/Suah|Suah]], and [[people/Harnepher|Harnepher]], and [[people/Shual|Shual]], and [[people/Beri|Beri]], and [[people/Imrah|Imrah]], ^36

[[people/Bezer|Bezer]], and [[people/Hodaviah_3|Hod]], and [[people/Shamma|Shamma]], and [[people/Shilshah|Shilshah]], and [[people/Ithran_2|Ithran]], and [[people/Beera|Beera]]. ^37

The sons of [[people/Ithran_2|Jether]]:  [[people/Jephunneh_2|Jephunneh]], and [[people/Pispa|Pispa]], and [[people/Ara|Ara]]. ^38

The sons of [[people/Jephunneh_2|Ulla]]:  [[people/Arah|Arah]], and [[people/Hanniel_2|Hanniel]], and [[people/Rizia|Rizia]]. ^39

All these were the children of [[people/Asher|Asher]], heads of the fathers' houses, choice and mighty men of valor, chief of the princes. The number of them reckoned by genealogy for service in war was twenty-six thousand men. ^40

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