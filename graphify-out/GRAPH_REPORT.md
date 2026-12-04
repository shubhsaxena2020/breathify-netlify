# Graph Report - breathify-netlify  (2026-07-15)

## Corpus Check
- 2 files · ~41,476 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 5 nodes · 4 edges · 1 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6788dd3e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]

## God Nodes (most connected - your core abstractions)
1. `galleryMain` - 1 edges
2. `galleryThumbs` - 1 edges
3. `revealEls` - 1 edges
4. `orderForm` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (1 total, 0 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.40
Nodes (4): galleryMain, galleryThumbs, orderForm, revealEls

## Knowledge Gaps
- **4 isolated node(s):** `galleryMain`, `galleryThumbs`, `revealEls`, `orderForm`
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `galleryMain`, `galleryThumbs`, `revealEls` to the rest of the system?**
  _4 weakly-connected nodes found - possible documentation gaps or missing edges._