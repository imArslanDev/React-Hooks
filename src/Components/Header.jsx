import { memo } from "react";

const Header = ({newFunc}) => {
  console.log("Header Rendered");
  return (
    <>
      <header className="w-full bg-gray-900 text-white font-medium text-2xl text-center p-2">Header</header>
    </>
  );
};

export default memo(Header);
