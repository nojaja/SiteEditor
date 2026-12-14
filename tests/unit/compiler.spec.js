import { MDCompiler } from '../../src/js/compiler/mdcompiler.js'
import { ES6Compiler } from '../../src/js/compiler/es6compiler.js'
import FileData from '../../src/js/model/FileData.js'

// Stand-in for FileContainer: records the files a compiler writes
const makeContainer = () => {
  const files = {}
  return { files, putFile: async (file) => { files[file.getFilename()] = file } }
}

const makeSource = (filename, content) => {
  const file = new FileData()
  file.setFilename(filename)
  file.setContent(content)
  return file
}

describe('MDCompiler', () => {
  test('writes the markdown as an html file', async () => {
    const container = makeContainer()
    await new MDCompiler(container).compile(makeSource('readme.md', '# Title\n\n*text*'), '/out/')
    const html = container.files['/out/readme.html']
    expect(html.getType()).toBe('text/html; charset=UTF-8')
    expect(html.getContent()).toContain('<h1>Title</h1>')
    expect(html.getContent()).toContain('<em>text</em>')
  })
})

describe('ES6Compiler', () => {
  const logger = (errors) => ({ getError: () => (e) => errors.push(e), getInfo: () => () => {} })

  test('compiles ES2015 source down to ES5', async () => {
    const container = makeContainer()
    const errors = []
    await new ES6Compiler(container, logger(errors)).compile(makeSource('app.es6', 'const f = (a) => `x${a}`'), '/out/')
    expect(errors).toEqual([])
    const code = container.files['/out/app.js'].getContent()
    expect(code).toContain('var f = function f(a)')
    expect(code).not.toContain('=>')
  })

  test('reports a syntax error through the logger', async () => {
    const container = makeContainer()
    const errors = []
    await new ES6Compiler(container, logger(errors)).compile(makeSource('bad.es6', 'const = 1'), '/out/')
    expect(errors).toHaveLength(1)
    expect(container.files['/out/bad.js']).toBeUndefined()
  })
})
