"use client";
import Link from "next/link";
import { Navbar, NavbarContent, NavbarItem } from "@nextui-org/navbar";
import { usePathname } from "next/navigation";

interface routeProps {
  label: string;
  url: string;
}

const routes: routeProps[] = [
  {
    label: "Home",
    url: "/",
  },
  {
    label: "Projects",
    url: "/projects",
  },
  {
    label: "Contact",
    url: "/contact",
  },
  {
    label: "Resume",
    url: "/resume/sample.pdf",
  },
];

export const NavbarSection = () => {
  const pathname = usePathname();

  return (
    <Navbar
      classNames={{
        wrapper: [
          "bg-content2",
          "rounded-xl",
          "h-11",
          "my-8",
          "flex",
          "justify-center",
          "w-auto",
          "px-2",
        ],

        item: [
          "transition-all",
          "flex",
          "relative",
          "text-sm",
          "text-default-500",
          "font-medium",
          "items-center",
          "hover:text-opacity-60",
          "data-[active=true]:after:content-['']",
          "data-[active=true]:after:absolute",
          "data-[active=true]:after:bottom-0",
          "data-[active=true]:after:left-0",
          "data-[active=true]:after:right-0",
          "data-[active=true]:after:h-[2px]",
          "data-[active=true]:after:rounded-[2px]",
          "data-[active=true]:bg-background",
          "data-[active=true]:text-default-foreground",
          "data-[active=true]:dark:bg-default rounded-lg",
        ],
      }}
      isBlurred
    >
      <NavbarContent
        className=" sm:flex gap-4"
        justify="center"
      >
        {routes.map((section: routeProps) => (
          <NavbarItem
            key={section.url}
            isActive={pathname === section.url}
          >
            {section.label === "Resume" ? (
              <Link
                className="px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                color="foreground"
                href={section.url}
                download="sample.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                {section.label}
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M12 15V3m0 12l-4-4m4 4l4-4M2 17l.621 2.485A2 2 0 0 0 4.561 21h14.878a2 2 0 0 0 1.94-1.515L22 17"/>
                </svg>
              </Link>
            ) : (
              <Link
                className="px-3 py-1.5 rounded-lg"
                color="foreground"
                href={section.url}
              >
                {section.label}
              </Link>
            )}
          </NavbarItem>
        ))}
      </NavbarContent>
    </Navbar>
  );
};
