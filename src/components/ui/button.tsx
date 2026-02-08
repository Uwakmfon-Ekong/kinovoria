export default function Button({
  children,
  onClick,
    className = "",
}: Readonly<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}>) {
  return (
    <button
      className={`rounded-md bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 ${className}`}      
      onClick={onClick}
    >
      {children}
    </button>
  );
}   

