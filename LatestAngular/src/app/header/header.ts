import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  activeSection = 'about';

  @HostListener('window:scroll')
  updateActiveSection(): void {
    const experienceSection = document.getElementById('experience');

    this.activeSection =
      experienceSection && experienceSection.getBoundingClientRect().top <= 300
        ? 'experience'
        : 'about';
  }
}
