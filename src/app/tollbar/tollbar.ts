import { Component } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-tollbar',
  standalone:true,
  imports: [RouterLink,MatToolbarModule,MatButtonModule,MatIconModule],
  templateUrl: './tollbar.html',
  styleUrl: './tollbar.css',
})
export class Tollbar {}
