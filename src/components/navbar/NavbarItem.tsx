type NavbarItemProps = {
  label: string;
  href: string;
  onClick?: () => void;
};

export default function NavbarItem({
  label,
  href,
  onClick,
}: NavbarItemProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-black"
    >
      {label}
    </a>
  );
}