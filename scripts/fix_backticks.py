with open('scripts/fetch-book-texts.mjs', 'r') as f:
    content = f.read()
content = content.replace('\\\\`', '`')
content = content.replace('\\\\${', '${')
with open('scripts/fetch-book-texts.mjs', 'w') as f:
    f.write(content)
print('Done')
"