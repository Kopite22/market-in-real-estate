import { ReactNode } from 'react';

interface PageBodySectionProps {
  children?: ReactNode;
  css?: string;
}

const MainBasicBox = ({ children, css = '' }: PageBodySectionProps) => {
  return (
    <div
      className={`rounded-2xl bg-white shadow-[0_0_10px_0_rgba(0,0,0,0.05)] m-5 xs:m-0 p-5 xs:p-10 ${css}`}
    >
      {children}
    </div>
  );
};

export default MainBasicBox;
