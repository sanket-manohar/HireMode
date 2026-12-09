import { useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

export default function Markdown({ text }) {
  const html = useMemo(() => DOMPurify.sanitize(marked.parse(text || '', { breaks: true })), [text]);
  return <div className="md" dangerouslySetInnerHTML={{ __html: html }} />;
}
