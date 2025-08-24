import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onNextPage: () => void;
  onPreviousPage: () => void;
  onClickIndex: (index: number) => void;
};

export default function PaginationComponent({
  currentPage,
  totalPages,
  onNextPage,
  onPreviousPage,
  onClickIndex,
}: PaginationProps) {
  function handleClickIndex(index: number) {
    onClickIndex(index);
  }

  return (
    <Pagination>
      <PaginationContent>
        {/* Previous page button */}
        <PaginationItem>
          <PaginationPrevious
            className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
            aria-disabled={currentPage === 1 ? true : undefined}
            role={currentPage === 1 ? "link" : undefined}
            onClick={onPreviousPage}
          />
        </PaginationItem>

        {/* Page number links */}
        {Array.from({ length: totalPages }).map((_, index) => (
          <PaginationItem key={index}>
            <PaginationLink isActive={index === currentPage - 1} onClick={() => handleClickIndex(index + 1)}>
              {index + 1}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* Next page button */}
        <PaginationItem>
          <PaginationNext
            className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
            aria-disabled={totalPages <= 1 || currentPage >= totalPages ? true : undefined}
            role={totalPages <= 1 || currentPage >= totalPages ? "link" : undefined}
            onClick={onNextPage}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
