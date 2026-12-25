import Image from 'next/image';

export default function PortraitCycle() {
  return (
    <span className="headline-photo portrait-cycle" aria-hidden="true">
      {[0, 1, 2, 3].map(i => (
        <Image key={i} src={`/images/studio/portrait-${i}.webp`} alt="" width={660} height={300} loading="eager" className={`portrait-frame portrait-frame-${i}`} />
      ))}
    </span>
  );
}
