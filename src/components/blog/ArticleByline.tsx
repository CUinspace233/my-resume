import { localizedPath, siteAuthor } from '@/lib/seo';

type Props = {
  locale: string;
  publishedTime: string;
  modifiedTime?: string;
};

function formatDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso));
}

/** Visible author + date line; mirrors the BlogPosting JSON-LD for search and AI engines. */
export default function ArticleByline({ locale, publishedTime, modifiedTime }: Props) {
  const isChinese = locale === 'zh';
  const showUpdated = modifiedTime && modifiedTime !== publishedTime;

  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-2 text-sm text-[#666666] dark:text-[#a1a1a1]">
      <span>{isChinese ? '作者' : 'By'}</span>
      <a
        href={localizedPath(locale)}
        rel="author"
        className="font-medium text-[#171717] underline-offset-4 hover:underline dark:text-[#ededed]"
      >
        {siteAuthor}
      </a>
      <span aria-hidden="true">·</span>
      <time dateTime={publishedTime}>{formatDate(publishedTime, locale)}</time>
      {showUpdated ? (
        <>
          <span aria-hidden="true">·</span>
          <span>
            {isChinese ? '更新于 ' : 'Updated '}
            <time dateTime={modifiedTime}>{formatDate(modifiedTime, locale)}</time>
          </span>
        </>
      ) : null}
    </p>
  );
}
