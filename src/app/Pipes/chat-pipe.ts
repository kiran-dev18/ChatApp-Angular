import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'chat'
})
export class ChatPipe implements PipeTransform {

  transform(value: string): unknown {
    const str = value.replaceAll('**', '').replaceAll('\n','<br />')
    
    return str;
  }

}
