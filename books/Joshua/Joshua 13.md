---
type: chapter
book: Joshua 
book_id: 6 
chapter: 13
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
## Chapter 13
Now [[people/Joshua|Joshua]] was old and well stricken in years; and Yahweh said to him, You are old and well stricken in years, and there remains yet very much land to be possessed. ^1

This is the land that yet remains:  all the regions of the Philistines, and all the Geshurites; ^2

from the Shihor, which is before Egypt, even to the border of Ekron northward, [which] is reckoned to the Canaanites; the five lords of the Philistines; the Gazites, and the Ashdodites, the Ashkelonites, the Gittites, and the Ekronites; also the Avvim, ^3

on the south; all the land of the Canaanites, and Mearah that belongs to the Sidonians, to Aphek, to the border of the Amorites; ^4

and the land of the Gebalites, and all Lebanon, toward the sunrise, from Baal Gad under Mount Hermon to the entrance of Hamath; ^5

all the inhabitants of the hill country from Lebanon to Misrephoth Maim, even all the Sidonians; them will I drive out from before the children of Israel:  only allot you it to Israel for an inheritance, as I have commanded you. ^6

Now therefore divide this land for an inheritance to the nine tribes, and the half-tribe of [[people/Manasseh|Manasseh]]. ^7

With him the Reubenites and the Gadites received their inheritance, which [[people/Moses|Moses]] gave them, beyond the Jordan eastward, even as Moses the servant of Yahweh gave them: ^8

from Aroer, that is on the edge of the valley of the Arnon, and the city that is in the middle of the valley, and all the plain of Medeba to Dibon; ^9

and all the cities of [[people/Sihon|Sihon]] king of the Amorites, who reigned in Heshbon, to the border of the children of [[people/Ben-ammi|Ammon]]; ^10

and Gilead, and the border of the Geshurites and Maacathites, and all Mount Hermon, and all Bashan to Salecah; ^11

all the kingdom of [[people/Og|Og]] in Bashan, who reigned in Ashtaroth and in Edrei (the same was left of the remnant of the Rephaim); for these did [[people/Moses|Moses]] strike, and drove them out. ^12

Nevertheless the children of [[people/Jacob|Israel]] didn't drive out the Geshurites, nor the Maacathites:  but Geshur and Maacath dwell in the midst of Israel to this day. ^13

Only to the tribe of [[people/Levi|Levi]] he gave no inheritance; the offerings of Yahweh, the God of Israel, made by fire are his inheritance, as he spoke to him. ^14

Moses gave to the tribe of the children of Reuben according to their families. ^15

Their border was from Aroer, that is on the edge of the valley of the Arnon, and the city that is in the middle of the valley, and all the plain by Medeba; ^16

Heshbon, and all its cities that are in the plain; Dibon, and Bamoth Baal, and Beth Baal Meon, ^17

and Jahaz, and Kedemoth, and Mephaath, ^18

and Kiriathaim, and Sibmah, and Zereth Shahar in the mount of the valley, ^19

and Beth Peor, and the slopes of Pisgah, and Beth Jeshimoth, ^20

and all the cities of the plain, and all the kingdom of [[people/Sihon|Sihon]] king of the Amorites, who reigned in Heshbon, whom [[people/Moses|Moses]] struck with the chiefs of Midian, [[people/Evi|Evi]], and [[people/Rekem|Rekem]], and [[people/Zur_2|Zur]], and [[people/Hur_2|Hur]], and [[people/Reba|Reba]], the princes of Sihon, who lived in the land. ^21

[[people/Balaam|Balaam]] also the son of [[people/Beor_2|Beor]], the soothsayer, did the children of [[people/Jacob|Israel]] kill with the sword among the rest of their slain. ^22

The border of the children of [[people/Reuben|Reuben]] was the Jordan, and the border [of it]. This was the inheritance of the children of Reuben according to their families, the cities and the villages of it. ^23

[[people/Moses|Moses]] gave to the tribe of [[people/Gad|Gad]], to the children of Gad, according to their families. ^24

Their border was Jazer, and all the cities of Gilead, and half the land of the children of [[people/Ben-ammi|Ammon]], to Aroer that is before Rabbah; ^25

and from Heshbon to Ramath Mizpeh, and Betonim; and from Mahanaim to the border of Debir; ^26

and in the valley, Beth Haram, and Beth Nimrah, and Succoth, and Zaphon, the rest of the kingdom of [[people/Sihon|Sihon]] king of Heshbon, the Jordan and the border [of it], to the uttermost part of the sea of Chinnereth beyond the Jordan eastward. ^27

This is the inheritance of the children of [[people/Gad|Gad]] according to their families, the cities and the villages of it. ^28

[[people/Moses|Moses]] gave [inheritance] to the half-tribe of [[people/Manasseh|Manasseh]]: and it was for the half-tribe of the children of Manasseh according to their families. ^29

Their border was from Mahanaim, all Bashan, all the kingdom of [[people/Og|Og]] king of Bashan, and all the towns of Jair, which are in Bashan, sixty cities: ^30

and half Gilead, and Ashtaroth, and Edrei, the cities of the kingdom of [[people/Og|Og]] in Bashan, were for the children of [[people/Machir|Machir]] the son of [[people/Manasseh|Manasseh]], even for the half of the children of Machir according to their families. ^31

These are the inheritances which [[people/Moses|Moses]] distributed in the plains of Moab, beyond the Jordan at Jericho, eastward. ^32

But to the tribe of [[people/Levi|Levi]] [[people/Moses|Moses]] gave no inheritance:  Yahweh, the God of Israel, is their inheritance, as he spoke to them. ^33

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