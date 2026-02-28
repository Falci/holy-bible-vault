---
type: person
person_id: Chelubai_1
---
# Chelubai 

## Tribe
Judah


## Relationships
 - [[books/1 Chronicles/1 Chronicles 2#^9|1 Chronicles 2:9]]: son of [[Hezron_2|Hezron]] 
 - [[books/1 Chronicles/1 Chronicles 2#^18|1 Chronicles 2:18]]: husband of [[Azubah_2|Azubah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^18|1 Chronicles 2:18]]: husband of [[Jerioth|Jerioth]] 
 - [[books/1 Chronicles/1 Chronicles 2#^18|1 Chronicles 2:18]]: father of [[Jesher|Jesher]] 
 - [[books/1 Chronicles/1 Chronicles 2#^18|1 Chronicles 2:18]]: father of [[Shobab_2|Shobab]] 
 - [[books/1 Chronicles/1 Chronicles 2#^19|1 Chronicles 2:19]]: husband of [[Ephrath|Ephrath]] 
 - [[books/1 Chronicles/1 Chronicles 2#^20|1 Chronicles 2:20]]: father of [[Hur|Hur]] 
 - [[books/1 Chronicles/1 Chronicles 2#^42|1 Chronicles 2:42]]: father of [[Mesha_2|Mesha]] 
 - [[books/1 Chronicles/1 Chronicles 2#^46|1 Chronicles 2:46]]: concubinator of [[Ephah_2|Ephah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^46|1 Chronicles 2:46]]: father of [[Haran_2|Haran]] 
 - [[books/1 Chronicles/1 Chronicles 2#^46|1 Chronicles 2:46]]: father of [[Moza|Moza]] 
 - [[books/1 Chronicles/1 Chronicles 2#^46|1 Chronicles 2:46]]: father of [[Gazez|Gazez]] 
 - [[books/1 Chronicles/1 Chronicles 2#^48|1 Chronicles 2:48]]: concubinator of [[Maacah_4|Maacah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^48|1 Chronicles 2:48]]: father of [[Sheber|Sheber]] 
 - [[books/1 Chronicles/1 Chronicles 2#^48|1 Chronicles 2:48]]: father of [[Tirhanah|Tirhanah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^49|1 Chronicles 2:49]]: father of [[Shaaph_2|Shaaph]] 
 - [[books/1 Chronicles/1 Chronicles 2#^49|1 Chronicles 2:49]]: father of [[Sheva_2|Sheva]] 
 - [[books/1 Chronicles/1 Chronicles 2#^49|1 Chronicles 2:49]]: father of [[Achsah_2|Achsah]] 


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