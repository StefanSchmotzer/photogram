import { Component,inject } from '@angular/core';
import { Subscribers } from '../services/subscribers';

@Component({
  imports: [],
  selector: 'app-single-subscriber',
  styleUrl: './single-subscriber.scss',
  templateUrl: './single-subscriber.html',
})
export class SingleSubscriber {

  subscriberService = inject(Subscribers)

  changeFollowStatus(sub: { name: string; followed: boolean; followsYou: boolean}){

    if(sub.followsYou){
      sub.followsYou = false;
    }else{
      sub.followsYou = true
    }
  }

}
