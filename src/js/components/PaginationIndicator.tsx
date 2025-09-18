import { type FC, Fragment } from "nano-jsx";
import type { PaginationOptions } from "./paginationts";

interface PaginationProps {
  pagination: PaginationOptions;
  paginateIndicator: HTMLElement;
}

export const PaginationIndicator: FC<PaginationProps> = ({ pagination }) => {
  const totalItems = pagination.totalNumber ?? 0;
  const pageSize = pagination.pageSize ?? 1; // default to 1 if undefined
  const totalPages = Math.ceil(totalItems / pageSize);
  const currentPage = pagination.pageNumber ?? 1; // default to 1 if undefined
  return (
    <Fragment>
      <p class="fw-medium">Page {currentPage} of {totalPages}</p>
    </Fragment>
  );
};
