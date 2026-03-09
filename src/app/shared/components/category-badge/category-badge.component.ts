import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-category-badge',
  templateUrl: './category-badge.component.html',
  standalone: false
})
export class CategoryBadgeComponent {
  @Input() categoria: string = '';
}