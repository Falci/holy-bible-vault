---
type: person
person_id: Jeiel_2
---
# Jeiel 

## Tribe
Benjamin


## Relationships
 - [[books/1 Chronicles/1 Chronicles 8#^29|1 Chronicles 8:29]]: husband of [[Maacah_6|Maacah]] 
 - [[books/1 Chronicles/1 Chronicles 8#^30|1 Chronicles 8:30]]: father of [[Abdon_3|Abdon]] 
 - [[books/1 Chronicles/1 Chronicles 8#^30|1 Chronicles 8:30]]: father of [[Zur_3|Zur]] 
 - [[books/1 Chronicles/1 Chronicles 8#^30|1 Chronicles 8:30]]: father of [[Kish_2|Kish]] 
 - [[books/1 Chronicles/1 Chronicles 8#^30|1 Chronicles 8:30]]: father of [[Baal_2|Baal]] 
 - [[books/1 Chronicles/1 Chronicles 8#^30|1 Chronicles 8:30]]: father of [[Nadab_4|Nadab]] 
 - [[books/1 Chronicles/1 Chronicles 8#^31|1 Chronicles 8:31]]: father of [[Gedor_3|Gedor]] 
 - [[books/1 Chronicles/1 Chronicles 8#^31|1 Chronicles 8:31]]: father of [[Ahio_3|Ahio]] 
 - [[books/1 Chronicles/1 Chronicles 8#^31|1 Chronicles 8:31]]: father of [[Zecher|Zecher]] 
 - [[books/1 Chronicles/1 Chronicles 8#^32|1 Chronicles 8:32]]: father of [[Mikloth|Mikloth]] 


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