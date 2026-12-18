import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Course, CourseService } from '../../services/course';

@Component({
  selector: 'app-courses',
  imports: [RouterLink],
  templateUrl: './courses.html',
})
export class Courses implements OnInit {
  private route = inject(ActivatedRoute);
  private courseService = inject(CourseService);

  selectedCategory = 'All';
  courses: Course[] = [];

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] || 'All';
      this.courses = this.courseService.getCourses(this.selectedCategory);
    });
  }
}