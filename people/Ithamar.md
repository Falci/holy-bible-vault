---
type: person
person_id: Ithamar_1
---
# Ithamar 

## Tribe
Levi


## Relationships
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: son of [[Aaron|Aaron]] 
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: son of [[Elisheba|Elisheba]] 
 - [[books/1 Chronicles/1 Chronicles 24#^7|1 Chronicles 24:7]]: ancestor of [[Jedaiah_3|Jedaiah]] 
 - [[books/1 Chronicles/1 Chronicles 24#^8|1 Chronicles 24:8]]: ancestor of [[Seorim|Seorim]] 
 - [[books/1 Chronicles/1 Chronicles 24#^9|1 Chronicles 24:9]]: ancestor of [[Mijamin|Mijamin]] 
 - [[books/1 Chronicles/1 Chronicles 24#^10|1 Chronicles 24:10]]: ancestor of [[Abijah_5|Abijah]] 
 - [[books/1 Chronicles/1 Chronicles 24#^11|1 Chronicles 24:11]]: ancestor of [[Shecaniah_2|Shecaniah]] 
 - [[books/1 Chronicles/1 Chronicles 24#^12|1 Chronicles 24:12]]: ancestor of [[Jakim_2|Jakim]] 
 - [[books/1 Chronicles/1 Chronicles 24#^13|1 Chronicles 24:13]]: ancestor of [[Jeshebeab|Jeshebeab]] 
 - [[books/1 Chronicles/1 Chronicles 24#^14|1 Chronicles 24:14]]: ancestor of [[Immer_2|Immer]] 
 - [[books/1 Chronicles/1 Chronicles 24#^15|1 Chronicles 24:15]]: ancestor of [[Happizzez|Happizzez]] 
 - [[books/1 Chronicles/1 Chronicles 24#^16|1 Chronicles 24:16]]: ancestor of [[Jehezkel|Jehezkel]] 
 - [[books/1 Chronicles/1 Chronicles 24#^17|1 Chronicles 24:17]]: ancestor of [[Gamul|Gamul]] 
 - [[books/1 Chronicles/1 Chronicles 24#^18|1 Chronicles 24:18]]: ancestor of [[Maaziah|Maaziah]] 
 - [[books/Ezra/Ezra 8#^2|Ezra 8:2]]: ancestor of [[Daniel|Daniel]] 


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