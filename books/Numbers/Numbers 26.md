---
type: chapter
book: Numbers 
book_id: 4 
chapter: 26
verses: 65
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
## Chapter 26
It happened after the plague, that Yahweh spoke to [[people/Moses|Moses]] and to [[people/Eleazar|Eleazar]] the son of [[people/Aaron|Aaron]] the priest, saying, ^1

Take the sum of all the congregation of the children of [[people/Jacob|Israel]], from twenty years old and upward, by their fathers' houses, all who are able to go forth to war in Israel. ^2

[[people/Moses|Moses]] and [[people/Eleazar|Eleazar]] the priest spoke with them in the plains of Moab by the Jordan at Jericho, saying, ^3

[Take the sum of the people], from twenty years old and upward; as Yahweh commanded [[people/Moses|Moses]] and the children of [[people/Jacob|Israel]], that came forth out of the land of Egypt. ^4

[[people/Reuben|Reuben]], the firstborn of [[people/Jacob|Israel]]; the sons of Reuben: [of] [[people/Hanoch_2|Hanoch]], the family of the Hanochites; of [[people/Pallu|Pallu]], the family of the Palluites; ^5

of [[people/Hezron|Hezron]], the family of the Hezronites; of [[people/Carmi|Carmi]], the family of the Carmites. ^6

These are the families of the Reubenites; and those who were numbered of them were forty-three thousand seven hundred thirty. ^7

The sons of [[people/Pallu|Pallu]]:  [[people/Eliab_2|Eliab]]. ^8

The sons of [[people/Eliab_2|Eliab]]:  [[people/Nemuel|Nemuel]], and [[people/Dathan|Dathan]], and [[people/Abiram|Abiram]].  These are that Dathan and Abiram, who were called of the congregation, who strove against [[people/Moses|Moses]] and against [[people/Aaron|Aaron]] in the company of [[people/Korah_3|Korah]], when they strove against Yahweh, ^9

and the earth opened its mouth, and swallowed them up together with [[people/Korah_3|Korah]], when that company died; what time the fire devoured two hundred fifty men, and they became a sign. ^10

Notwithstanding, the sons of [[people/Korah_3|Korah]] didn't die. ^11

The sons of [[people/Simeon|Simeon]] after their families:  of [[people/Jemuel|Nemuel]], the family of the Nemuelites; of [[people/Jamin|Jamin]], the family of the Jaminites; of [[people/Jachin|Jachin]], the family of the Jachinites; ^12

of [[people/Zohar_2|Zerah]], the family of the Zerahites; of [[people/Shaul_2|Shaul]], the family of the Shaulites. ^13

These are the families of the Simeonites, twenty-two thousand two hundred. ^14

The sons of [[people/Gad|Gad]] after their families:  of [[people/Ziphion|Zephon]], the family of the Zephonites; of [[people/Haggi|Haggi]], the family of the Haggites; of [[people/Shuni|Shuni]], the family of the Shunites; ^15

of [[people/Ezbon|Ozni]], the family of the Oznites; of [[people/Eri|Eri]], the family of the Erites; ^16

of Arod, the family of the Arodites; of [[people/Areli|Areli]], the family of the Arelites. ^17

These are the families of the sons of Gad according to those who were numbered of them, forty thousand and five hundred. ^18

The sons of [[people/Judah|Judah]]:  [[people/Er|Er]] and [[people/Onan|Onan]]; and Er and Onan died in the land of Canaan. ^19

The sons of [[people/Judah|Judah]] after their families were:  of [[people/Shelah_2|Shelah]], the family of the Shelanites; of [[people/Perez|Perez]], the family of the Perezites; of [[people/Zerah_3|Zerah]], the family of the Zerahites. ^20

The sons of [[people/Perez|Perez]] were:  of [[people/Hezron_2|Hezron]], the family of the Hezronites; of [[people/Hamul|Hamul]], the family of the Hamulites. ^21

These are the families of Judah according to those who were numbered of them, seventy-six thousand five hundred. ^22

The sons of [[people/Issachar|Issachar]] after their families:  [of] [[people/Tola|Tola]], the family of the Tolaites; of [[people/Puvvah|Puvah]], the family of the Punites; ^23

of [[people/Iob|Jashub]], the family of the Jashubites; of [[people/Shimron|Shimron]], the family of the Shimronites. ^24

These are the families of Issachar according to those who were numbered of them, sixty-four thousand three hundred. ^25

The sons of [[people/Zebulun|Zebulun]] after their families:  of [[people/Sered|Sered]], the family of the Seredites; of [[people/Elon_2|Elon]], the family of the Elonites; of [[people/Jahleel|Jahleel]], the family of the Jahleelites. ^26

These are the families of the Zebulunites according to those who were numbered of them, sixty thousand five hundred. ^27

The sons of [[people/Joseph|Joseph]] after their families:  [[people/Manasseh|Manasseh]] and [[people/Ephraim|Ephraim]]. ^28

The sons of [[people/Manasseh|Manasseh]]:  of [[people/Machir|Machir]], the family of the Machirites; and Machir became the father of [[people/Gilead|Gilead]]; of Gilead, the family of the Gileadites. ^29

These are the sons of [[people/Gilead|Gilead]]:  [of] [[people/Iezer|Iezer]], the family of the Iezerites; of [[people/Helek|Helek]], the family of the Helekites; ^30

and [of] [[people/Asriel|Asriel]], the family of the Asrielites; and [of] [[people/Shechem_2|Shechem]], the family of the Shechemites; ^31

and [of] [[people/Shemida|Shemida]], the family of the Shemidaites; and [of] [[people/Hepher|Hepher]], the family of the Hepherites. ^32

[[people/Zelophehad|Zelophehad]] the son of [[people/Hepher|Hepher]] had no sons, but daughters: and the names of the daughters of Zelophehad were [[people/Mahlah|Mahlah]], and [[people/Noah_2|Noah]], [[people/Hoglah|Hoglah]], [[people/Milcah_2|Milcah]], and [[people/Tirzah|Tirzah]]. ^33

These are the families of [[people/Manasseh|Manasseh]]; and those who were numbered of them were fifty-two thousand seven hundred. ^34

These are the sons of [[people/Ephraim|Ephraim]] after their families: of [[people/Shuthelah|Shuthelah]], the family of the Shuthelahites; of [[people/Becher_2|Becher]], the family of the Becherites; of [[people/Tahan|Tahan]], the family of the Tahanites. ^35

These are the sons of [[people/Shuthelah|Shuthelah]]:  of [[people/Eran|Eran]], the family of the Eranites. ^36

These are the families of the sons of [[people/Ephraim|Ephraim]] according to those who were numbered of them, thirty-two thousand five hundred. These are the sons of [[people/Joseph|Joseph]] after their families. ^37

The sons of [[people/Benjamin|Benjamin]] after their families:  of [[people/Bela_2|Bela]], the family of the Belaites; of [[people/Ashbel|Ashbel]], the family of the Ashbelites; of [[people/Ehi|Ahiram]], the family of the Ahiramites; ^38

of [[people/Muppim|Shephupham]], the family of the Shuphamites; of [[people/Huppim|Hupham]], the family of the Huphamites. ^39

The sons of [[people/Bela_2|Bela]] were [[people/Ard|Ard]] and [[people/Naaman|Naaman]]:  [of Ard], the family of the Ardites; of Naaman, the family of the Naamites. ^40

These are the sons of [[people/Benjamin|Benjamin]] after their families; and those who were numbered of them were forty-five thousand six hundred. ^41

These are the sons of [[people/Dan|Dan]] after their families:  of [[people/Hushim|Shuham]], the family of the Shuhamites.  These are the families of Dan after their families. ^42

All the families of the Shuhamites, according to those who were numbered of them, were sixty-four thousand four hundred. ^43

The sons of [[people/Asher|Asher]] after their families:  of [[people/Imnah|Imnah]], the family of the Imnites; of Ishvi, the family of the Ishvites; of [[people/Beriah|Beriah]], the family of the Berites. ^44

Of the sons of [[people/Beriah|Beriah]]:  of [[people/Heber|Heber]], the family of the Heberites; of [[people/Malchiel|Malchiel]], the family of the Malchielites. ^45

The name of the daughter of [[people/Asher|Asher]] was [[people/Serah|Serah]]. ^46

These are the families of the sons of [[people/Asher|Asher]] according to those who were numbered of them, fifty-three thousand and four hundred. ^47

The sons of [[people/Naphtali|Naphtali]] after their families:  of [[people/Jahzeel|Jahzeel]], the family of the Jahzeelites; of [[people/Guni|Guni]], the family of the Gunites; ^48

of [[people/Jezer|Jezer]], the family of the Jezerites; of [[people/Shillem|Shillem]], the family of the Shillemites. ^49

These are the families of [[people/Naphtali|Naphtali]] according to their families; and those who were numbered of them were forty-five thousand four hundred. ^50

These are those who were numbered of the children of [[people/Jacob|Israel]], six hundred one thousand seven hundred thirty. ^51

Yahweh spoke to [[people/Moses|Moses]], saying, ^52

To these the land shall be divided for an inheritance according to the number of names. ^53

To the more you shall give the more inheritance, and to the fewer you shall give the less inheritance: to everyone according to those who were numbered of him shall his inheritance be given. ^54

Notwithstanding, the land shall be divided by lot: according to the names of the tribes of their fathers they shall inherit. ^55

According to the lot shall their inheritance be divided between the more and the fewer. ^56

These are those who were numbered of the Levites after their families:  of [[people/Gershon|Gershon]], the family of the Gershonites; of [[people/Kohath|Kohath]], the family of the Kohathites; of [[people/Merari|Merari]], the family of the Merarites. ^57

These are the families of [[people/Levi|Levi]]:  the family of the Libnites, the family of the Hebronites, the family of the Mahlites, the family of the Mushites, the family of the Korahites. [[people/Kohath|Kohath]] became the father of [[people/Amram|Amram]]. ^58

The name of [[people/Amram|Amram]]'s wife was [[people/Jochebed|Jochebed]], the daughter of [[people/Levi|Levi]], who was born to Levi in Egypt:  and she bore to Amram [[people/Aaron|Aaron]] and [[people/Moses|Moses]], and [[people/Miriam|Miriam]] their sister. ^59

To [[people/Aaron|Aaron]] were born [[people/Nadab|Nadab]] and [[people/Abihu|Abihu]], [[people/Eleazar|Eleazar]] and [[people/Ithamar|Ithamar]]. ^60

[[people/Nadab|Nadab]] and [[people/Abihu|Abihu]] died, when they offered strange fire before Yahweh. ^61

Those who were numbered of them were twenty-three thousand, every male from a month old and upward:  for they were not numbered among the children of [[people/Jacob|Israel]], because there was no inheritance given them among the children of Israel. ^62

These are those who were numbered by [[people/Moses|Moses]] and [[people/Eleazar|Eleazar]] the priest, who numbered the children of [[people/Jacob|Israel]] in the plains of Moab by the Jordan at Jericho. ^63

But among these there was not a man of them who were numbered by [[people/Moses|Moses]] and [[people/Aaron|Aaron]] the priest, who numbered the children of [[people/Jacob|Israel]] in the wilderness of Sinai. ^64

For Yahweh had said of them, They shall surely die in the wilderness. There was not left a man of them, save [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]], and [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]]. ^65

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