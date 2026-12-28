import sanitizeHtml from 'sanitize-html';

export function sanitizeCourseHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ['p', 'br', 'strong', 'em', 'u', 's', 'h2', 'h3', 'blockquote', 'ul', 'ol', 'li', 'a', 'span', 'img'],
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt'],
      p: ['style'], h2: ['style'], h3: ['style'],
      span: ['style'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: { img: ['data'] },
    allowedStyles: {
      p: { 'text-align': [/^(left|center|right|justify)$/] },
      h2: { 'text-align': [/^(left|center|right|justify)$/] },
      h3: { 'text-align': [/^(left|center|right|justify)$/] },
      span: {
        color: [/^#[0-9a-f]{6}$/i],
        'background-color': [/^#[0-9a-f]{6}$/i],
        'font-size': [/^(12|14|16|18|20|24|28)px$/],
        'font-family': [/^(Arial|Georgia|Courier New|Pretendard)$/],
      },
    },
    exclusiveFilter: frame => frame.tag === 'img' && !/^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(frame.attribs.src ?? ''),
  });
}
