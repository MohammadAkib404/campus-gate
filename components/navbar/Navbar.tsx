import { dummyNavbarMenuItemList } from "@/lib/assets/dummyDataProps";
import { inter } from "@/lib/assets/fonts";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <div className="relative z-0 flex h-fit w-full items-center justify-between bg-white px-10 py-4">
      {/* Logo */}
      <Link href={"#"} className="flex h-fit w-fit">
        <Image
          src={"/dummy-logo.svg"}
          alt=""
          className="h-auto w-10"
          width={58}
          height={40}
        />
      </Link>

      {/* Middle-Section */}
      <div className="absolute left-0 -z-1 flex h-fit w-full items-center justify-center">
        {/* Menubar */}
        <div className="flex h-fit w-fit items-center gap-4">
          {/* Menu-Item */}
          {dummyNavbarMenuItemList.map((item, idx) => (
            <Link
              href={item.url}
              className={`${inter.className} h-fit w-fit rounded-sm px-4 py-1.5 text-[12px] font-medium text-[#444444] hover:bg-[#444444]/3`}
              key={item.id}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Login / Create Account */}
      <div className="flex h-fit w-fit items-center gap-2">
        {/* Login */}
        <Link
          href={"#"}
          className={`${inter.className} h-fit w-fit rounded-sm border border-[#444444] bg-white px-5 py-2 text-[12px] font-semibold text-[#444444] hover:bg-[#444444]/5`}
        >
          Sign in
        </Link>

        {/* Create Account */}
        <Link
          href={"#"}
          className={`${inter.className} h-fit w-fit rounded-sm bg-[#444444] px-5 py-2 text-[12px] font-semibold text-white hover:bg-[#444444]/95`}
        >
          Create account
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
