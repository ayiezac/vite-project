/** LatestVideoWrapper.tsx */
import type { FC } from 'nano-jsx';
import { LatestVideo } from './LatestVideo';


interface LatestVideoWrapperProps {
  pageNumber: number;
  mapInfoData: Map<string, {
    page_url: string;
    thumbnail: string;
    title: string;
    description: string;
    youtube_id: string;
    alt: string;
  }>;
}

export const LatestVideoWrapper: FC<LatestVideoWrapperProps> = ({
  pageNumber,
  mapInfoData,
}: LatestVideoWrapperProps) => {
  if (pageNumber !== 1) {
    return null; // unmount component when not on page 1
  }

  const iterator = mapInfoData.entries();
  const firstVideo = iterator.next().value;

  if (!firstVideo) {
    return null;
  }

  return (
    <LatestVideo
      page_url={firstVideo[1].page_url}
      thumbnail={firstVideo[1].thumbnail}
      title={firstVideo[1].title}
      description={firstVideo[1].description}
      youtube_id={firstVideo[1].youtube_id}
      alt={firstVideo[1].alt}
    />
  );
};
