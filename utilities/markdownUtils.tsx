import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { renderToStaticMarkup } from "react-dom/server";
const { convert } = require("html-to-text");

interface MarkdownUtils {
  convertMarkdownToText: (markdown: string) => string;
  getFirst80Chars: (text: string) => string;
  processMarkdown: (markdown: string) => string;
}

const markdownUtils: MarkdownUtils = {
  convertMarkdownToText(markdown: string): string {
    // Render Markdown to HTML using ReactMarkdown
    const htmlString = renderToStaticMarkup(
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    );

    // Convert HTML to plain text
    return convert(htmlString, {
      wordwrap: 130, // Adjust wordwrap if necessary
    });
  },

  getFirst80Chars(text: string): string {
    if (text.length <= 80) return text;
    let truncatedText = text.substring(0, 80);
    const lastSpaceIndex = truncatedText.lastIndexOf(" ");
    if (lastSpaceIndex !== -1) {
      truncatedText = truncatedText.substring(0, lastSpaceIndex);
    }
    return truncatedText;
  },

  processMarkdown(markdown: string): string {
    // Convert Markdown to plain text
    const plainText = this.convertMarkdownToText(markdown);
    // Get the first 80 characters
    return this.getFirst80Chars(plainText);
  },
};

export default markdownUtils;
