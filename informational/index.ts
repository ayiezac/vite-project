import '../src/main';
import informationalData from '../src/data/informational-video.json' with {
  type: 'json',
};
import { PaginationWrapper } from '../src/js/components/PaginationWrapper';

const latestCardContainer = document.querySelector(
  '#latest-card-container',
) as HTMLElement;
const listContainer = document.querySelector('#list-container') as HTMLElement;
const paginateContainer = document.querySelector(
  '#paginateContainer',
) as HTMLElement;
const paginateIndicator = document.querySelector(
  '#pagination-indicator',
) as HTMLElement;

if (!latestCardContainer || !listContainer || !paginateContainer) {
  throw new Error('Element not found.');
}

PaginationWrapper(
  informationalData,
  paginateContainer,
  latestCardContainer,
  listContainer,
  paginateIndicator,
);
