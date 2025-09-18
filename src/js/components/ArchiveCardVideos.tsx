import { type FC, Img, Link } from 'nano-jsx';
import type { Video } from '../types/video.types';

export const ArchiveCardVideos: FC<Video> = ({
  page_url,
  thumbnail,
  title,
  description,
}: Video) => {
  return (
    <div class="col">
      <Link href={`/informational${page_url}`} class="text-decoration-none link-dark">
        <div class="card h-100 border-0">
          <div class="bg-body-secondary ratio ratio-16x9 w-100">
            <Img
              src={thumbnail}
              alt={title}
              width={413}
              height={232}
              decoding="async"
              class="card-img-top lazy img-fluid d-block"
              lazy={true}
              style={{ aspectRatio: '16 / 9' }}
            />
          </div>
          <div class="card-body">
            <h3 class="card-title fs-5 text-dark">{title}</h3>
            <p class="card-text px-0" title={description}>{description}</p>
          </div>
        </div>
      </Link>
    </div>
  );
};
