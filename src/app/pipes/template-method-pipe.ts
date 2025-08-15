import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'templateMethod'
})
export class TemplateMethodPipe implements PipeTransform {
  transform<T>(value: unknown, handler: (value: any) => T, context?: any): unknown {
    if (context)
      return handler.call(context, value);

    return handler(value);
  }
}
