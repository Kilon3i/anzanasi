import Image from 'next/image'

interface ProjectImageWindowProps {
  image: string
  imageFit?: 'cover' | 'contain'
  title: string
  sizes: string
}

export function ProjectImageWindow({
  image,
  imageFit = 'cover',
  title,
  sizes,
}: ProjectImageWindowProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl shadow-black/10 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/30">
      <div className="flex h-9 items-center border-b border-black/5 bg-zinc-100 px-3 dark:border-white/5 dark:bg-zinc-800">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="flex-1 truncate px-4 text-center text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
          {title}
        </span>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
        <Image
          src={image}
          alt={`${title} interface preview`}
          fill
          sizes={sizes}
          className={
            imageFit === 'contain'
              ? 'object-contain'
              : 'object-cover transition-transform duration-500 group-hover:scale-[1.03]'
          }
        />
      </div>
    </div>
  )
}
