# odin-jest-testing-practice

## Functions included/tested:
- A `capitalize` function that takes a string and returns it with the first character capitalized.
- A `reverseString` function that takes a string and returns it reversed.
- A `calculator` object that contains functions for the basic operations: `add`, `subtract`, `divide`, and `multiply`.
  - Each of these functions should take two numbers and return the correct calculation.
- A `caesarCipher` function that takes a string and a shift factor and returns it with each character “shifted”.
  - wraps around from "z" to "a"
  - preserves lower and upper cases
  - does not interact with non-alphabetical characters
- An `analyzeArray` function that takes an array of numbers and returns an object with the following properties: `average`, `min`, `max`, and `length`.


## npm (dev) commands
`npm install` to install all dev dependencies.<br>
`npm outdated` to check if any packages are outdated.<br>
`npm update` to update outdated packages.

`npm run dev` to open a webpack server for viewing changes in real time without needing to build (server link: http://localhost:8080/).<br>
`npm run build` to bundle everything in `src` into `dist`.<br>
`npm test` to run all jest tests.

## List of packages used:
- webpack
  - module bundler
- webpack-cli
  - module bundler
- html-webpack-plugin
  - bundling for html
- style-loader
  - bundling for css
- css-loader
  - bundling for css
- html-loader
  - bundling of images loaded via image files (images from urls are covered by css-loader)
- webpack-dev-server
  - previewing webapp before building it
- eslint
  - linter, code styling
- prettier
  - formatter, code layout formatter
- jest
  - testing functions
- babel
  - to fix jest's issues with imports
