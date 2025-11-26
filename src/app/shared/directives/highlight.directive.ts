import { Directive, ElementRef, AfterViewInit, input } from '@angular/core';
import hljs from 'highlight.js/lib/core';
import typescript from 'highlight.js/lib/languages/typescript';
import javascript from 'highlight.js/lib/languages/javascript';
import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import scss from 'highlight.js/lib/languages/scss';

// Register languages
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('html', xml);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('css', css);
hljs.registerLanguage('scss', scss);

/**
 * Syntax Highlighting Directive
 * 
 * Automatically highlights code blocks using Highlight.js
 * 
 * Usage:
 * <pre><code appHighlight [language]="'typescript'">{{ code }}</code></pre>
 * 
 * LEARNING: This demonstrates:
 * - Custom attribute directives
 * - AfterViewInit lifecycle hook
 * - Direct DOM manipulation
 * - Third-party library integration
 */
@Directive({
    selector: '[appHighlight]',
    standalone: true
})
export class HighlightDirective implements AfterViewInit {
    /**
     * Optional language specification
     */
    language = input<string>('');

    constructor(private el: ElementRef) { }

    ngAfterViewInit(): void {
        const element = this.el.nativeElement;
        const lang = this.language();

        if (lang) {
            element.className = `language-${lang}`;
        }

        // Apply syntax highlighting
        hljs.highlightElement(element);
    }
}
