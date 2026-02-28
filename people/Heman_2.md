---
type: person
person_id: Heman_2
---
# Heman 

## Tribe
Levi


## Relationships
 - [[books/1 Chronicles/1 Chronicles 6#^33|1 Chronicles 6:33]]: son of [[Joel|Joel]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Bukkiah|Bukkiah]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Mattaniah_3|Mattaniah]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Uzziel_4|Uzziel]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Shebuel_2|Shebuel]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Jerimoth_3|Jerimoth]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Hananiah_3|Hananiah]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Hanani_2|Hanani]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Eliathah|Eliathah]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Giddalti|Giddalti]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Romamti-ezer|Romamti-ezer]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Joshbekashah|Joshbekashah]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Mallothi|Mallothi]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Hothir|Hothir]] 
 - [[books/1 Chronicles/1 Chronicles 25#^4|1 Chronicles 25:4]]: father of [[Mahazioth|Mahazioth]] 
 - [[books/2 Chronicles/2 Chronicles 29#^13|2 Chronicles 29:13]]: ancestor of [[Jehiel_4|Jehiel]] 
 - [[books/2 Chronicles/2 Chronicles 29#^13|2 Chronicles 29:13]]: ancestor of [[Shimei_12|Shimei]] 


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