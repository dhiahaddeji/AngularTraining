import {Component, OnInit} from '@angular/core';
import {EventsService} from '../../shared/data/events.service';
import {Eventy} from '../../models/eventy';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  list: Eventy[] = []
   constructor(private service: EventsService) {
   }
   ngOnInit() {
     this.service.getAllEvents().subscribe(
       events => {
         this.list=events
       }
     )
   }

  get topThree(): Eventy[] {
    if (!this.list) { return []; }
    return this.list.slice()
      .sort((a,b) => (b.nbrLike ?? 0) - (a.nbrLike ?? 0))
      .slice(0,3);
  }

  isTop(e: Eventy) {
    return this.topThree.some(t => t.id === e.id);
  }
}
