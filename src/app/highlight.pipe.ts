import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'highlight',
  standalone: true
})
export class HighlightPipe implements PipeTransform {
  transform(value: string, arg: string): string {
    if (!arg || !value) {
      return value;
    }
    const regex = new RegExp(`(${this.escapeRegex(arg)})`, 'gi');
    return value.replace(regex, '<mark>$1</mark>');
  }

  private escapeRegex(keyword: string) {
    return keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); 
  }
}
