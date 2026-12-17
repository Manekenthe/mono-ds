import * as React from 'react';
import {
  Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationFirst,
  PaginationPrevious, PaginationNext, PaginationLast, PaginationEllipsis,
  IconChevronLeft, IconChevronRight,
} from '../ui/Pagination';

// 1. Default
export function PaginationDefault() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious /></PaginationItem>
        <PaginationItem><PaginationLink>1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink isActive>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink>3</PaginationLink></PaginationItem>
        <PaginationItem><PaginationEllipsis /></PaginationItem>
        <PaginationItem><PaginationNext /></PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

// 2. Numbers
export function PaginationNumbers() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationLink>1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink isActive>3</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink>4</PaginationLink></PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

// 3. Icons only
export function PaginationIconsOnly() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationLink aria-label="Go to previous page"><IconChevronLeft /></PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink aria-label="Go to next page"><IconChevronRight /></PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

// 4. Arrows
export function PaginationArrows() {
  return (
    <Pagination>
      <PaginationContent className="gap-[4px]">
        <PaginationItem><PaginationPrevious /></PaginationItem>
        <PaginationItem><PaginationNext /></PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

// 5. With ellipsis
export function PaginationWithEllipsis() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious /></PaginationItem>
        <PaginationItem><PaginationLink>1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink isActive>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink>3</PaginationLink></PaginationItem>
        <PaginationItem><PaginationEllipsis /></PaginationItem>
        <PaginationItem><PaginationNext /></PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

// 6. With first and last
export function PaginationWithFirstLast() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationFirst /></PaginationItem>
        <PaginationItem><PaginationPrevious /></PaginationItem>
        <PaginationItem><PaginationLink>1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink isActive>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink>3</PaginationLink></PaginationItem>
        <PaginationItem><PaginationEllipsis /></PaginationItem>
        <PaginationItem><PaginationNext /></PaginationItem>
        <PaginationItem><PaginationLast /></PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
