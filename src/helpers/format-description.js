import xss from 'xss'

const options = {
  whiteList: {
    a: ['href', 'title', 'target', 'style'],
    p: ['class', 'style'],
    div: ['class', 'style'],
    span: ['class', 'style'],
    img: ['src', 'alt', 'title', 'width', 'height'],
    h1: ['class', 'style'],
    h2: ['class', 'style'],
    h3: ['class', 'style'],
    h4: ['class', 'style'],
    h5: ['class', 'style'],
    h6: ['class', 'style'],
    ul: ['class', 'style'],
    ol: ['class', 'style'],
    li: ['class', 'style'],
    blockquote: ['class'],
    pre: ['class'],
    code: ['class'],
    table: ['class'],
    thead: ['class'],
    tbody: ['class'],
    tr: ['class'],
    th: ['class'],
    td: ['class'],
    iframe: ['src', 'frameborder', 'allowfullscreen', 'width', 'height'],
    br: [],
    strong: [],
  },
}

const myxss = new xss.FilterXSS(options)

export function formatDescription(description, num = 60) {
  return `${description?.substring(0, num)}...`
}

export const sanitizedData = (cont) => ({
  __html: myxss.process(cont),
})
