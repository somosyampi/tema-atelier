import { Video } from '@useyampi/store-components/video'
import { EXAMPLE_IMAGE, Head, Hint, type Props } from '../../src/shared'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <section className="video-section" data-width={settings.width}>
      <Head kicker={settings.kicker} title={settings.title} />
      {settings.url ? (
        <Video url={settings.url} title={settings.title ?? ''} sizes={settings.width === 'full' ? '100vw' : '(min-width: 1440px) 1340px, 94vw'} />
      ) : (
        <>
          <div className="video-example">
            <img src={EXAMPLE_IMAGE} alt="" />
          </div>
          <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>
        </>
      )}
    </section>
  )
}
