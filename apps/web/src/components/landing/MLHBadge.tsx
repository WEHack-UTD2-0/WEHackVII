import Link from "next/link";
import Image from "next/image";

export default function MLHBadge() {
  return (
    <Link
      id="mlh-trust-badge"
      className="fixed right-[50px] top-0 z-[10000] block w-[10%] min-w-[60px] max-w-[100px]"
      href="https://www.mlh.com/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2027-season&utm_content=blue"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Image
        src="https://logged-assets.s3.amazonaws.com/trust-badge/2027/mlh-trust-badge-2027-blue.svg"
        alt="Major League Hacking 2027 Hackathon Season"
        width={100}
        height={175}
        unoptimized
        className="h-auto w-full"
        style={{ width: "100%" }}
      />
    </Link>
  );
}