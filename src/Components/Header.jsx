import { memo } from "react";

const Header = ({newFunc}) => {
  console.log("Header Rendered");
  return (
    <>
      <div>Header</div>
    </>
  );
};

export default memo(Header);
