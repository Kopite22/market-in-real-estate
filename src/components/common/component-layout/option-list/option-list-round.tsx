import { ReactNode } from 'react';
const OptionListRound = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex mt-1 md:mt-0 w-fit">
      <div className="flex items-center gap-5 bg-[#F0F0F0] rounded-[100px] py-2 px-3">
        {children}
      </div>
    </div>
  );
};

export default OptionListRound;
