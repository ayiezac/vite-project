import fastdom from 'fastdom';
import { Fragment, render } from 'nano-jsx';
import type { Video } from '../types/video.types';
import { ArchiveCardVideos } from './ArchiveCardVideos';
import { LatestVideoWrapper } from './LatestVideoWrapper';
import { PaginationIndicator } from './PaginationIndicator';
import { pagination } from './paginationts';

const scrollToSection = () => {
  fastdom.measure(() => {
    const mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
};

export function PaginationWrapper(
  data: Video[],
  paginationContainer: HTMLElement,
  latestCardContainer: HTMLElement,
  listContainer: HTMLElement,
  paginateIndicator: HTMLElement,
) {
  pagination(paginationContainer, {
    pageSize: 7,
    dataSource: data,
    autoHidePrevious: true,
    autoHideNext: true,
    afterPageOnClick: scrollToSection,
    beforePreviousOnClick: scrollToSection,
    afterNextOnClick: scrollToSection,
    callback: (data: Video[], pagination) => {
      const mapInfoData = new Map(
        data.map(
          ({ youtube_id, title, description, page_url, thumbnail, alt }) => [
            youtube_id,
            { title, description, page_url, youtube_id, thumbnail, alt },
          ],
        ),
      );

      const entries = [...mapInfoData.entries()];
      const listEntries =
        pagination.pageNumber === 1 ? entries.slice(1) : entries.slice(0, 6);

      if (pagination.pageNumber !== 1) {
        latestCardContainer.style.minHeight = '';
        latestCardContainer.className = '';
      } else {
        latestCardContainer.classList.remove('height');
        latestCardContainer.classList.add('mt-3', 'row');
      }

      render(
        <LatestVideoWrapper
          pageNumber={pagination.pageNumber}
          mapInfoData={mapInfoData}
        />,
        latestCardContainer,
      );

      render(
        <PaginationIndicator
          pagination={{
            pageNumber: pagination.pageNumber,
            pageSize: pagination.pageSize,
            totalNumber: pagination.totalNumber,
            dataSource: data,
          }}
          paginateIndicator={paginateIndicator}
        />,
        paginateIndicator,
      );

      render(
        <Fragment>
          {listEntries.map(([_key, value]) => (
            <ArchiveCardVideos {...value} />
          ))}
        </Fragment>,
        listContainer,
      );
    },
  });
}
