---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 11
verses: 47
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
## Chapter 11
Then all Israel gathered themselves to [[people/David|David]] to Hebron, saying, Behold, we are your bone and your flesh. ^1

In times past, even when [[people/Saul|Saul]] was king, it was you who led out and brought in Israel:  and Yahweh your God said to you, You shall be shepherd of my people Israel, and you shall be prince over my people Israel. ^2

So all the elders of Israel came to the king to Hebron; and [[people/David|David]] made a covenant with them in Hebron before Yahweh; and they anointed David king over Israel, according to the word of Yahweh by [[people/Samuel|Samuel]]. ^3

[[people/David|David]] and all Israel went to Jerusalem (the same is Jebus); and the Jebusites, the inhabitants of the land, were there. ^4

The inhabitants of Jebus said to [[people/David|David]], You shall not come in here. Nevertheless David took the stronghold of Zion; the same is the city of David. ^5

[[people/David|David]] said, Whoever strikes the Jebusites first shall be chief and captain.  [[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]] went up first, and was made chief. ^6

[[people/David|David]] lived in the stronghold; therefore they called it the city of David. ^7

He built the city round about, from Millo even round about; and [[people/Joab|Joab]] repaired the rest of the city. ^8

[[people/David|David]] grew greater and greater; for Yahweh of Armies was with him. ^9

Now these are the chief of the mighty men whom [[people/David|David]] had, who shown themselves strong with him in his kingdom, together with all Israel, to make him king, according to the word of Yahweh concerning Israel. ^10

This is the number of the mighty men whom [[people/David|David]] had: [[people/Josheb-basshebeth|Jashobeam]], the son of a Hachmonite, the chief of the thirty; he lifted up his spear against three hundred and killed them at one time. ^11

After him was [[people/Eleazar_3|Eleazar]] the son of [[people/Dodo_2|Dodo]], the Ahohite, who was one of the three mighty men. ^12

He was with [[people/David|David]] at Pasdammim, and there the Philistines were gathered together to battle, where was a plot of ground full of barley; and the people fled from before the Philistines. ^13

They stood in the midst of the plot, and defended it, and killed the Philistines; and Yahweh saved them by a great victory. ^14

Three of the thirty chief men went down to the rock to [[people/David|David]], into the cave of Adullam; and the army of the Philistines were encamped in the valley of Rephaim. ^15

[[people/David|David]] was then in the stronghold, and the garrison of the Philistines was then in Bethlehem. ^16

[[people/David|David]] longed, and said, Oh that one would give me water to drink of the well of Bethlehem, which is by the gate! ^17

The three broke through the army of the Philistines, and drew water out of the well of Bethlehem, that was by the gate, and took it, and brought it to [[people/David|David]]:  but David would not drink of it, but poured it out to Yahweh, ^18

and said, My [[people/YHVH|God]] forbid it me, that I should do this: shall I drink the blood of these men who have put their lives in jeopardy? for with [the jeopardy of] their lives they brought it.  Therefore he would not drink it. These things did the three mighty men. ^19

Abishai, the brother of [[people/Joab|Joab]], he was chief of the three; for he lifted up his spear against three hundred and killed them, and had a name among the three. ^20

Of the three, he was more honorable than the two, and was made their captain:  however he didn't attain to the [first] three. ^21

[[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]], the son of a valiant man of Kabzeel, who had done mighty deeds, he killed the two [sons of] [[people/Ariel|Ariel]] of Moab:  he went down also and killed a lion in the midst of a pit in time of snow. ^22

He killed an Egyptian, a man of great stature, five cubits high; and in the Egyptian's hand was a spear like a weaver's beam; and he went down to him with a staff, and plucked the spear out of the Egyptian's hand, and killed him with his own spear. ^23

These things did [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]], and had a name among the three mighty men. ^24

Behold, he was more honorable than the thirty, but he didn't attain to the [first] three:  and [[people/David|David]] set him over his guard. ^25

Also the mighty men of the armies:  [[people/Asahel|Asahel]] the brother of [[people/Joab|Joab]], [[people/Elhanan|Elhanan]] the son of [[people/Jaare-oregim|Dodo]] of Bethlehem, ^26

[[people/Shammah_4|Shammoth]] the Harorite, [[people/Helez|Helez]] the Pelonite, ^27

[[people/Ira_2|Ira]] the son of [[people/Ikkesh|Ikkesh]] the Tekoite, [[people/Abiezer|Abiezer]] the Anathothite, ^28

[[people/Sibbecai|Sibbecai]] the Hushathite, [[people/Zalmon|Ilai]] the Ahohite, ^29

[[people/Maharai|Maharai]] the Netophathite, [[people/Heleb|Heled]] the son of [[people/Baanah_2|Baanah]] the Netophathite, ^30

[[people/Ittai|Ithai]] the son of [[people/Ribai|Ribai]] of Gibeah of the children of [[people/Benjamin|Benjamin]], [[people/Benaiah_2|Benaiah]] the Pirathonite, ^31

[[people/Hiddai|Hurai]] of the brooks of Gaash, [[people/Abi-albon|Abiel]] the Arbathite, ^32

[[people/Azmaveth|Azmaveth]] the Baharumite, [[people/Eliahba|Eliahba]] the Shaalbonite, ^33

the sons of [[people/Jashen|Hashem]] the Gizonite, [[people/Jonathan_5|Jonathan]] the son of [[people/Shammah_5|Shagee]] the Hararite, ^34

[[people/Ahiam|Ahiam]] the son of [[people/Sharar|Sacar]] the Hararite, [[people/Eliphelet_2|Eliphal]] the son of [[people/Ahasbai|Ur]], ^35

[[people/Eliam_2|Hepher]] the Mecherathite, [[people/Ahijah_6|Ahijah]] the Pelonite, ^36

[[people/Hezro|Hezro]] the Carmelite, [[people/Paarai|Naarai]] the son of [[people/Ezbai|Ezbai]], ^37

[[people/Igal_2|Joel]] the brother of [[people/Nathan_3|Nathan]], [[people/Bani|Mibhar]] the son of [[people/Hagri|Hagri]], ^38

[[people/Zelek|Zelek]] the Ammonite, [[people/Naharai|Naharai]] the Berothite, the armor bearer of [[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]], ^39

[[people/Ira_3|Ira]] the Ithrite, [[people/Gareb|Gareb]] the Ithrite, ^40

[[people/Uriah|Uriah]] the Hittite, [[people/Zabad_3|Zabad]] the son of [[people/Ahlai_2|Ahlai]], ^41

[[people/Adina|Adina]] the son of [[people/Shiza|Shiza]] the Reubenite, a chief of the Reubenites, and thirty with him, ^42

[[people/Hanan_3|Hanan]] the son of [[people/Maacah_7|Maacah]], and [[people/Joshaphat|Joshaphat]] the Mithnite, ^43

[[people/Uzzia|Uzzia]] the Ashterathite, [[people/Shama|Shama]] and [[people/Jeiel_3|Jeiel]] the sons of [[people/Hotham_2|Hotham]] the Aroerite, ^44

[[people/Jediael|Jediael]] the son of [[people/Shimri_2|Shimri]], and [[people/Joha_2|Joha]] his brother, the Tizite, ^45

[[people/Eliel_4|Eliel]] the Mahavite, and [[people/Jeribai|Jeribai]], and [[people/Joshaviah|Joshaviah]], the sons of [[people/Elnaam|Elnaam]], and [[people/Ithmah|Ithmah]] the Moabite, ^46

[[people/Eliel_5|Eliel]], and [[people/Obed_3|Obed]], and [[people/Jaasiel|Jaasiel]] the Mezobaite. ^47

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