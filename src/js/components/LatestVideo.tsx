import { type FC, Img, Link } from 'nano-jsx';
import type { Video } from '../types/video.types';

export const LatestVideo: FC<Video> = ({
  page_url = '',
  thumbnail = '',
  title = '',
  description = '',
}) => {
  return (
    <Link
      href={`/informational${page_url}`}
      class="text-decoration-none link-dark"
    >
      <article class="card border-0">
        <div class="row g-0">
          <div class="col-md-7 has-yt-play-btn">
            <div class="bg-body-secondary ratio ratio-16x9 w-100">
              <Img
              src={thumbnail}
              class="img-fluid lazy d-block w-100 h-100 object-fit-cover"
              alt={title}
              fetchPriority="high"
              decoding="async"
              lazy={true}
              style={{ aspectRatio: '16 / 9' }}
              />
            </div>
          </div>
          <div class="col-md-5">
            <div class="card-body border rounded-end border-0">
              <h2 class="card-title text-dark mb-3 fw-medium">{title}</h2>
              <p class="card-text px-0">{description}</p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};
