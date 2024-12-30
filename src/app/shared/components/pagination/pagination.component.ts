import { NgTemplateOutlet } from '@angular/common';
import { Component, Input, Output, EventEmitter, ContentChild, TemplateRef } from '@angular/core';

@Component({
  selector: 'onw-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
  standalone: true,
  imports: [
    NgTemplateOutlet
]
})
export class PaginationComponent {
  @Input() totalRecords: number = 0; // Total number of items in the dataset
  @Input() itemsPerPage: number = 10; // Items per page
  @Input() currentPage: number = 1; // Current page number
  @Input() isLoading: boolean = true; // Loading state
  @Output() pageChange = new EventEmitter<number>(); // Event emitted when the page changes

  @ContentChild('pageButton', { static: false }) pageButtonTemplate: TemplateRef<any> | null = null; // Template for page buttons

  get totalPages(): number {
    return Math.ceil(this.totalRecords / this.itemsPerPage); // Calculate the total number of pages
  }

  // Generate a list of page numbers with ellipses
  get displayedPages(): (number | string)[] {
    const pages: (number | string)[] = [];
    const totalPages = this.totalPages;
    const currentPage = this.currentPage;
    const range = 2; // Number of pages to show before/after the current page

    if (totalPages <= 5) {
      // If the total number of pages is less than or equal to 5, show all pages
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Add first page and ellipsis if necessary
      if (currentPage > range + 2) {
        pages.push(1);
        pages.push('...');
      }

      // Add pages around the current page
      for (let i = Math.max(1, currentPage - range); i <= Math.min(totalPages, currentPage + range); i++) {
        pages.push(i);
      }

      // Add last page and ellipsis if necessary
      if (currentPage < totalPages - range - 1) {
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  }

  // Navigate to a specific page
  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
      this.currentPage = page;
      this.pageChange.emit(this.currentPage); // Emit the page change event
    }
  }

  // Navigate to the previous page
  prevPage(): void {
    if (this.currentPage > 1) {
      this.onPageChange(this.currentPage - 1);
    }
  }

  // Navigate to the next page
  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.onPageChange(this.currentPage + 1);
    }
  }

  // Navigate to the first page
  firstPage(): void {
    if (this.currentPage !== 1) {
      this.onPageChange(1);
    }
  }

  // Navigate to the last page
  lastPage(): void {
    if (this.currentPage !== this.totalPages) {
      this.onPageChange(this.totalPages);
    }
  }
}
