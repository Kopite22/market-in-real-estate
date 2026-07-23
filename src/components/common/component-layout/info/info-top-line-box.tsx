import { icons } from '@/assets/icons';
import { noMobileView } from '@/lib/utils';

const InfoTopLineBox = ({
  text = '',
  css = noMobileView,
}: {
  text?: string;
  css?: string;
}) => {
  return (
    <div
      className={`xs:flex items-center w-full rounded-[100px] mb-5 py-4 px-10 bg-white shadow-[0_0_10px_0_rgba(0,0,0,0.05)] ${css}`}
    >
      <img src={icons.iconSmile} alt="info icon" className="mr-5" />
      {text && (
        <p className="text-[#006AEB] text-[14px] lg:text-base not-italic font-medium leading-[100%]">
          {text}
        </p>
      )}
    </div>
  );
};

export default InfoTopLineBox;
