import { asset } from '@/lib/assets'

/** "Follow your heart" rhythm lockup — sized in em so the whole composition scales with its font size. */
export default function HeartLockup({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-[3.0625em] w-[10em] max-w-full text-[clamp(44px,8.6vw,64px)] ${className}`} aria-label="Follow your heart" role="img">
      <p aria-hidden className="font-script absolute left-0 top-0 whitespace-nowrap text-[1em] leading-[1.3125em] tracking-[-0.028em] text-coral">
        Follow your
      </p>
      <div aria-hidden className="absolute left-[0.078em] top-[1.0225em] flex h-[1.945em] w-[5.683em] items-center justify-center">
        <p className="font-script w-[5.625em] -rotate-2 text-[1em] leading-[1.75em] tracking-[-0.031em] text-coral">heart</p>
      </div>
      <div aria-hidden className="almy-beat absolute left-[3.0625em] top-[1.156em] h-[1.6875em] w-[1.898em]">
        <div className="absolute inset-[25.19%_18.72%_11.88%_20.25%]">
          <div className="absolute inset-[-1.39%_-1.27%]">
            <img alt="" className="block size-full max-w-none" src={asset('832ae.svg')} />
          </div>
        </div>
        <div className="absolute inset-[10.65%_12.64%_38%_14.86%]">
          <div className="absolute inset-[-1.7%_-1.07%]">
            <img alt="" className="block size-full max-w-none" src={asset('fb276.svg')} />
          </div>
        </div>
        <div className="absolute inset-[43.12%_30.56%_34.38%_32.22%]">
          <div className="absolute inset-[-7.64%_-4.11%_-7.64%_-4.1%]">
            <img alt="" className="block size-full max-w-none" src={asset('73c02.svg')} />
          </div>
        </div>
        <div className="absolute inset-[13.75%_7.78%_22.27%_6.67%]">
          <div className="absolute inset-[-1.76%_-0.91%_0_-1.17%]">
            <img alt="" className="block size-full max-w-none" src={asset('f5664.svg')} />
          </div>
        </div>
      </div>
    </div>
  )
}
