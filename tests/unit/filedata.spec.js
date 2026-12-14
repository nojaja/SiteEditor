import FileData from '../../src/js/model/FileData.js'

describe('FileData', () => {
  test('keeps the content and type it is given', () => {
    const file = new FileData()
    file.setFilename('/public/index.html')
    file.setType('text/html; charset=UTF-8')
    file.setContent('<p>hi</p>')
    expect(file.getFilename()).toBe('/public/index.html')
    expect(file.getType()).toBe('text/html; charset=UTF-8')
    expect(file.getContent()).toBe('<p>hi</p>')
  })
})
