import SectionHeading from '@/components/SectionHeading'
import { screens } from '@/content/landing'
import ScreenGallery from './ScreenGallery'

export default function Screens() {
  return (
    <section id="screens" aria-labelledby="screens-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="screens-title" label={screens.label} top={screens.titleTop} bottom={screens.titleBottom} />
          <p className="text-sm text-neutral-600">{screens.caption}</p>
        </div>
        <ScreenGallery items={screens.items} tabsLabel={screens.tabsLabel} />
      </div>
    </section>
  )
}
