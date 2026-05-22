import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HighlightPipe } from './highlight.pipe';

interface Article {
  title: string;
  date: string;
  excerpt: string;
}

const ARTICLES: Article[] = [
  {
    title: 'Understanding the difference between grid-template and grid-auto',
    date: 'Oct 09, 2018',
    excerpt: 'With all the new properties related to CSS Grid Layout, one of the distinctions that always confused me was the difference between the grid-template-* and grid-auto-* properties. Specifically the difference between grid-template-rows/columns and grid-auto-rows/columns. Although I knew they were to d...'
  },
  {
    title: 'Recreating the GitHub Contribution Graph with CSS Grid Layout',
    date: 'Sep 20, 2018',
    excerpt: 'CSS Grid Layout is exceptionally good at two-dimensional layouts, and the GitHub contribution graph is a prime example of such a layout. By using grid-template-rows and grid-auto-columns we can quickly set up the visual representation...'
  },
  {
    title: 'A Complete Guide to Grid',
    date: 'May 12, 2018',
    excerpt: 'Our comprehensive guide to CSS grid, focusing on all the settings both for the grid parent container and the grid child elements. We will cover grid-template-areas, grid-column, grid-row, and more...'
  },
  {
    title: 'Flexbox vs CSS Grid - Which should you use?',
    date: 'Mar 03, 2018',
    excerpt: 'When CSS Grid first became a highly anticipated layout module, one of the biggest questions was how it differed from Flexbox. Both are layout models, but they are built for different purposes...'
  },
  {
    title: 'Introduction to Angular Standalone Components',
    date: 'Nov 14, 2022',
    excerpt: 'Angular introduced standalone components, eliminating the need for NgModules. This changes how you bootstrap and architect your applications completely...'
  },
  {
    title: 'TypeScript Advanced Types',
    date: 'Jan 22, 2021',
    excerpt: 'Learn about discriminated unions, mapped types, and conditional types to push your TypeScript skills further...'
  },
  {
    title: 'Creating Beautiful UI with modern CSS',
    date: 'Feb 10, 2023',
    excerpt: 'Modern CSS provides all the tools you need to build stunning user interfaces without relying on heavy frameworks. Focus on native HTML/CSS elements to create performant apps...'
  },
  {
    title: 'Why grid-gap is now just gap',
    date: 'Apr 05, 2020',
    excerpt: 'The grid-gap property has been deprecated in favor of just gap, aligning it with both flexbox and multi-column layout modules...'
  },
  {
    title: 'Dynamic Design Principles',
    date: 'Aug 18, 2023',
    excerpt: 'Creating an interface that feels responsive and alive encourages interaction. Achieve this with hover effects, micro-animations, and interactive elements...'
  },
  {
    title: 'Mastering the grid layout for dashboards',
    date: 'Dec 01, 2021',
    excerpt: 'Dashboards are complex UI structures that benefit immensely from the explicit placement capabilities of the grid layout engine...'
  }
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HighlightPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  searchQuery = signal<string>('grid');

  filteredArticles = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) {
      return ARTICLES;
    }
    return ARTICLES.filter(article => 
      article.title.toLowerCase().includes(query) || 
      article.excerpt.toLowerCase().includes(query)
    );
  });

  clearSearch() {
    this.searchQuery.set('');
  }
}
