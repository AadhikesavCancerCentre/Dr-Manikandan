import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  consultingHours = [
    { day: 'Thursday / வியாழன்', time: '9:00 AM – 2:00 PM', available: true },
    { day: 'Friday / வெள்ளி', time: '9:00 AM – 2:00 PM', available: true },
    { day: 'Saturday / சனி', time: '9:00 AM – 2:00 PM', available: true },
    { day: 'Sunday / ஞாயிறு', time: '9:00 AM – 2:00 PM', available: true },
    { day: 'Monday / திங்கள்', time: 'Not Available', available: false },
    { day: 'Tuesday / செவ்வாய்', time: 'Not Available', available: false },
    { day: 'Wednesday / புதன்', time: 'Not Available', available: false }
  ];

  whatsappLink = 'https://wa.me/917358871700';
  mapLink = 'https://www.google.com/maps/search/?api=1&query=Aadhikesav%20Cancer%20Centre%20Tenkasi';
  phoneNumber = 'tel:+917358871700';
}