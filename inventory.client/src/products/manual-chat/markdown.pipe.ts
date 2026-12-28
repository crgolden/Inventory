import { inject, Pipe, PipeTransform, SecurityContext } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { marked } from 'marked';

const PIPE_NAME = 'markdown';

@Pipe({
  name: PIPE_NAME,
  standalone: true,
})
export class MarkdownPipe implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);

  transform(value: string | null | undefined): string | null {
    if (!value) {
      return null;
    }

    const html = marked.parse(value) as string;
    return this.sanitizer.sanitize(SecurityContext.HTML, html);
  }
}
