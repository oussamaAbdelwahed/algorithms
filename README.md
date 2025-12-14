# Algorithms

A collection of algorithm implementations in TypeScript.

## Prerequisites

- Node.js v22.6.0 or higher (for experimental TypeScript support)

## Running TypeScript Files

Node.js now includes experimental support for running TypeScript files directly without compilation.

### Using the experimental strip-types flag

```bash
node --experimental-strip-types graph-theory/cycle-detection.ts
```

### Alternative: Using tsx (recommended for development)

Install tsx globally or as a dev dependency:

```bash
npm install -g tsx
# or
npm install --save-dev tsx
```

Then run:

```bash
tsx graph-theory/cycle-detection.ts
```

### Alternative: Traditional compilation

If you prefer to compile TypeScript first:

1. Install TypeScript:

```bash
npm install --save-dev typescript
```

2. Compile:

```bash
npx tsc
```

3. Run the compiled JavaScript:

```bash
node dist/graph-theory/cycle-detection.js
```

## Project Structure

```
graph-theory/
  └── cycle-detection.ts    # Cycle detection algorithms
```

## Note on Experimental Features

The `--experimental-strip-types` flag is available in Node.js 22.6.0+ and allows Node.js to run TypeScript files by stripping type annotations. This feature is experimental and may change in future versions.

For production use, consider using traditional TypeScript compilation with `tsc` or bundlers like esbuild.
