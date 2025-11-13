import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatPipe } from '../../Pipes/chat-pipe';
import { Api } from '../../Services/api';

@Component({
  selector: 'app-home',
  imports: [FormsModule, ChatPipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  userInput: string = '';
  loading: boolean = false;
  conversation: any[] = [];

  constructor(public api: Api) {}

  send() {
    if (!this.userInput.trim()) return;

    this.loading = true;
    this.api.getData(this.userInput).subscribe(
      (res: any) => {
        this.loading = false;
        const aiFull = res.choices[0].message.content;

        let newObj = {
          user: this.userInput,
          ai: '',           // gradually revealed
          aiFull: aiFull,   // store full string
          typing: true
        };

        this.conversation.push(newObj);
        this.userInput = '';
        this.animateAIText(this.conversation.length - 1);
      },
      (err) => {
        this.loading = false;
        console.log(err);
      }
    );
  }

  animateAIText(index: number) {
    const obj = this.conversation[index];
    const fullText = obj.aiFull;
    let i = 0;

    const intervalId = setInterval(() => {
      if (i < fullText.length) {
        obj.ai += fullText[i];
        i++;
      } else {
        obj.typing = false;
        clearInterval(intervalId);
      }
    }, 20); // typing speed in ms
  }

  reload() {
    location.reload();
  }
}
