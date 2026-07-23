import OptionListRound from '../../component-layout/option-list/option-list-round';
import { icons } from '@/assets/icons';

const OptionSingle = ({ label }: { label: string }) => {
  return (
    <OptionListRound>
      <div className="flex gap-[10px] items-center">
        <img src={icons.circleBlue} alt="icon" />
        <p className="text-[#2D2D2D] font-medium leading-tight font-pretendard text-[12px] xl:text-base whitespace-nowrap">
          {label}
        </p>
      </div>
    </OptionListRound>
  );
};

export default OptionSingle;
