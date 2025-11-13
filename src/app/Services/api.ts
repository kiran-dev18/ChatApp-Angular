import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments';
import { Observable } from 'rxjs';

const API_KEY = environment.apikey;
@Injectable({
  providedIn: 'root',
})
export class Api {
  private readonly API_URL = 'https://openrouter.ai/api/v1/chat/completions';
  private readonly MODEL = 'openai/gpt-3.5-turbo';
  constructor(public hc: HttpClient) {}
  getData(msg: string): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    });

    const body = {
      model: this.MODEL,
      messages: [
        {
          role: 'user',
          content: `${msg}`,
        },
      ],
    };

    return this.hc.post(this.API_URL, body, { headers });
  }
}
