import Link from "next/link";

export default function ProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex">
      <aside className="h-screen w-36 fixed">
        <nav className="flex flex-col">
          <Link href={"/profile/my-programs"}>My Programs</Link>
          <Link href={"/profile/my-account"}>My Account</Link>
        </nav>
      </aside>
      <div className="ml-36">{children}</div>
    </div>
  );
}
