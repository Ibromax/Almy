import type { ImgHTMLAttributes } from 'react'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & { png?: string; webp: string }

/** Serves the optimised WebP with the original Figma PNG as fallback. */
export default function Picture({ png, webp, alt = '', loading = 'lazy', decoding = 'async', ...rest }: Props) {
  if (!png) return <img src={webp} alt={alt} loading={loading} decoding={decoding} {...rest} />
  return (
    <picture className="contents">
      <source srcSet={webp} type="image/webp" />
      <img src={png} alt={alt} loading={loading} decoding={decoding} {...rest} />
    </picture>
  )
}
