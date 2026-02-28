---
type: person
person_id: Bani_4
---
# Bani 



## Relationships
 - [[books/Ezra/Ezra 2#^10|Ezra 2:10]]: descendant of [[Jacob|Jacob]] 
 - [[books/Ezra/Ezra 8#^10|Ezra 8:10]]: ancestor of [[Josiphiah|Josiphiah]] 
 - [[books/Ezra/Ezra 10#^29|Ezra 10:29]]: ancestor of [[Meshullam_10|Meshullam]] 
 - [[books/Ezra/Ezra 10#^29|Ezra 10:29]]: ancestor of [[Malluch_2|Malluch]] 
 - [[books/Ezra/Ezra 10#^29|Ezra 10:29]]: ancestor of [[Adaiah_6|Adaiah]] 
 - [[books/Ezra/Ezra 10#^29|Ezra 10:29]]: ancestor of [[Jashub|Jashub]] 
 - [[books/Ezra/Ezra 10#^29|Ezra 10:29]]: ancestor of [[Sheal|Sheal]] 
 - [[books/Ezra/Ezra 10#^29|Ezra 10:29]]: ancestor of [[Jeremoth_7|Jeremoth]] 
 - [[books/Ezra/Ezra 10#^34|Ezra 10:34]]: ancestor of [[Maadai|Maadai]] 
 - [[books/Ezra/Ezra 10#^34|Ezra 10:34]]: ancestor of [[Amram_2|Amram]] 
 - [[books/Ezra/Ezra 10#^34|Ezra 10:34]]: ancestor of [[Uel|Uel]] 
 - [[books/Ezra/Ezra 10#^35|Ezra 10:35]]: ancestor of [[Benaiah_9|Benaiah]] 
 - [[books/Ezra/Ezra 10#^35|Ezra 10:35]]: ancestor of [[Bedeiah|Bedeiah]] 
 - [[books/Ezra/Ezra 10#^35|Ezra 10:35]]: ancestor of [[Cheluhi|Cheluhi]] 
 - [[books/Ezra/Ezra 10#^36|Ezra 10:36]]: ancestor of [[Vaniah|Vaniah]] 
 - [[books/Ezra/Ezra 10#^36|Ezra 10:36]]: ancestor of [[Meremoth_2|Meremoth]] 
 - [[books/Ezra/Ezra 10#^36|Ezra 10:36]]: ancestor of [[Eliashib_6|Eliashib]] 
 - [[books/Ezra/Ezra 10#^37|Ezra 10:37]]: ancestor of [[Mattaniah_8|Mattaniah]] 
 - [[books/Ezra/Ezra 10#^37|Ezra 10:37]]: ancestor of [[Mattenai_2|Mattenai]] 
 - [[books/Ezra/Ezra 10#^37|Ezra 10:37]]: ancestor of [[Jaasu|Jaasu]] 
 - [[books/Ezra/Ezra 10#^38|Ezra 10:38]]: ancestor of [[Bani_5|Bani]] 
 - [[books/Ezra/Ezra 10#^38|Ezra 10:38]]: ancestor of [[Binnui_3|Binnui]] 
 - [[books/Ezra/Ezra 10#^38|Ezra 10:38]]: ancestor of [[Shimei_16|Shimei]] 
 - [[books/Ezra/Ezra 10#^39|Ezra 10:39]]: ancestor of [[Shelemiah|Shelemiah]] 
 - [[books/Ezra/Ezra 10#^39|Ezra 10:39]]: ancestor of [[Nathan_8|Nathan]] 
 - [[books/Ezra/Ezra 10#^39|Ezra 10:39]]: ancestor of [[Adaiah_7|Adaiah]] 
 - [[books/Ezra/Ezra 10#^40|Ezra 10:40]]: ancestor of [[Machnadebai|Machnadebai]] 
 - [[books/Ezra/Ezra 10#^40|Ezra 10:40]]: ancestor of [[Shashai|Shashai]] 
 - [[books/Ezra/Ezra 10#^40|Ezra 10:40]]: ancestor of [[Sharai|Sharai]] 
 - [[books/Ezra/Ezra 10#^41|Ezra 10:41]]: ancestor of [[Azarel_3|Azarel]] 
 - [[books/Ezra/Ezra 10#^41|Ezra 10:41]]: ancestor of [[Shelemiah_2|Shelemiah]] 
 - [[books/Ezra/Ezra 10#^41|Ezra 10:41]]: ancestor of [[Shemariah_4|Shemariah]] 
 - [[books/Ezra/Ezra 10#^42|Ezra 10:42]]: ancestor of [[Shallum_10|Shallum]] 
 - [[books/Ezra/Ezra 10#^42|Ezra 10:42]]: ancestor of [[Amariah_5|Amariah]] 
 - [[books/Ezra/Ezra 10#^42|Ezra 10:42]]: ancestor of [[Joseph_4|Joseph]] 


```dataviewjs
const currentPath = dv.current().file.path;
const chapters = dv.pages().where(p => p.type === "chapter");
let results = [];

for (let p of chapters) {
    // Load the actual text content of the chapter file
    const content = await dv.io.load(p.file.path);
    const lines = content.split('\n');

    // Find the line that links to the current file
    const matchingLine = lines.find(line => line.includes(`[[${currentPath.replace('.md', '')}`) || line.includes(`${p.file.outlinks.find(ol => ol.path === currentPath)?.display}]]`));

    if (matchingLine) {
        // Extract the anchor (the block ID after the ^)
        const anchorMatch = matchingLine.match(/\^(\d+)/);
        const anchor = anchorMatch ? anchorMatch[1] : "";
        
        // Construct display: "Exodus 2:5"
        const display = `${p.book} ${p.chapter}${anchor ? ":" + anchor : ""}`;
        
        // Link to the block: [[Exodus 2#^5|Exodus 2:5]]
        results.push(dv.fileLink(`${p.file.name}#^${anchor}`, false, display));
    }
}

dv.header(2, 'Mention in verses:')
if (results.length > 0) {
    dv.list(results);
} else {
	dv.paragraph('No verses found')
}
```