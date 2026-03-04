import { Component, OnInit } from '@angular/core';
import { OnePieceService } from '../../services/onepiece.service';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.scss']
})
export class CourseListComponent implements OnInit {
  characters: Character[] = [];
  loading = true;

  constructor(private api: OnePieceService) {}

  ngOnInit(): void {
    this.api.getCharacters().subscribe({
      next: (data) => {
        this.characters = (data || []).slice(0, 100);
      },
      error: () => {
        this.characters = [];
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}