# Copilot Demo

This small Node.js project is a playground for trying GitHub Copilot in your editor.

Files created:
- [package.json](package.json)
- [index.js](index.js)
- [src/utils.js](src/utils.js)
- [test.js](test.js)
- [.gitignore](.gitignore)

Quick start:

```bash
cd ~/Downloads/demo
npm install
npm start
```

Run tests:

```bash
npm test
```

How to try Copilot here:
- Open this folder in VS Code.
- Place the cursor in `src/utils.js` and type a new function comment like "// compute prime factors" then start writing the function name — Copilot will suggest implementations.
- Try asking Copilot to add a CLI flag in `index.js` (e.g., `--fib 20`) and accept or iterate on its suggestions.

Next ideas:
- Add argument parsing with `minimist` or `commander`.
- Ask Copilot to implement new utilities and tests.
