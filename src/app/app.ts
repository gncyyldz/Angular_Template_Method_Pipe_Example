import { Component, signal } from '@angular/core';
import { TemplateMethodPipe } from './pipes/template-method-pipe';

@Component({
  selector: 'app-root',
  imports: [TemplateMethodPipe],
  template: `
  <img [src]="[400, 500] | templateMethod: getImageUrl : this">
  <br>
  <img [src]="{width:400, height:500} | templateMethod: getImageUrlObject : this">
  <br>
  <span [style.color]="status() | templateMethod: getDotColor : this">
    ●
  </span>
  `
})
export class App {
  getImageUrlObject({ width, height }: { width: number, height: number }): string {
    return `https://static.scientificamerican.com/sciam/cache/file/9500DFFF-C2CB-4B66-839718537F898FFD_source.jpg?w=${width}&h=${height}`;
  }

  getImageUrl([width, height]: [number, number]): string {
    return `https://static.scientificamerican.com/sciam/cache/file/9500DFFF-C2CB-4B66-839718537F898FFD_source.jpg?w=${width}&h=${height}`;
  }

  // status = signal('active');
  status = signal('passive');
  getDotColor(status: string): string {
    return status === 'active' ? 'green' : 'red';
  }
}
