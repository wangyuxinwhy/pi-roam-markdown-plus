# Markdown+ · Smart links

Ordinary links stay links, including in a sentence. Recognized HTTPS URLs get local icons. Explicit Markdown labels are always preserved. To request a card, use a standalone block:

```markdown
<LinkCard url="https://github.com/owner/repo/pull/42" label="Review" />
```

`label` is optional. Other HTTPS sites fall back to an ordinary link. Title lookups require separate reader configuration. No generic page fetching.
