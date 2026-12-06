import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { IFrame } from './iframe.js';

describe('IFrame', () => {
  const node = { type: 'iframe', src: 'https://example.com', width: '80%' };

  it('keeps padding-based sizing when height is omitted', () => {
    const html = renderToStaticMarkup(createElement(IFrame, { node }));
    expect(html).toContain('padding-bottom:60%');
    expect(html).toContain('position:absolute');
  });

  it('uses the default width when only height is specified', () => {
    const html = renderToStaticMarkup(
      createElement(IFrame, { node: { type: 'iframe', src: node.src, height: '500px' } }),
    );
    expect(html).toContain('width:min(max(70%, 500px), 100%)');
    expect(html).toContain('height:500px');
    expect(html).not.toContain('padding-bottom');
  });

  it('uses the specified CSS height independently of the width', () => {
    const html = renderToStaticMarkup(
      createElement(IFrame, { node: { ...node, height: '30rem' } }),
    );
    expect(html).toContain('width:min(max(80%, 500px), 100%)');
    expect(html).toContain('height:30rem');
    expect(html).not.toContain('padding-bottom');
    expect(html).not.toContain('position:absolute');
  });
});
