import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  apiMessage = 'Loading...';
  private base = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
   this.http.get<{message: string
   }>(`${this.base}/api/hello`).subscribe({
     next: (res) => (this.apiMessage = res.message),
     error: () => (this.apiMessage = 'Error contacting API'), 
   });
 }
}
