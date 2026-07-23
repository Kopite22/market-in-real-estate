import OptionListRound from '../../component-layout/option-list/option-list-round';
import { regionGroupOptionsIsCapital } from '@/const/const';
import { RegionOption } from '@/types/pages/region';
import { icons } from '@/assets/icons';

const SelectRegionGroup = ({
  optionList = regionGroupOptionsIsCapital,
  selectedRegion,
  handleSelectedRegion,
}: {
  optionList?: RegionOption[];
  selectedRegion: RegionOption[];
  handleSelectedRegion: (e: RegionOption) => void;
}) => {
  const checkSelected = (v: RegionOption) => selectedRegion.includes(v);

  return (
    <OptionListRound>
      {optionList.map((v: RegionOption, i) => {
        return (
          <div
            key={'regionGroup' + i}
            className="flex items-center gap-[6px] xs:gap-[10px]"
            role="button"
            tabIndex={0}
            onClick={() => handleSelectedRegion(v)}
            onKeyDown={(e) => {
              e.key === 'Enter' || (e.key === ' ' && handleSelectedRegion(v));
            }}
          >
            <img
              width={14}
              height={14}
              className="w-2 h-2 xs:w-3.5 xs:h-3.5"
              src={checkSelected(v) ? v.icon : icons.circleGray}
              alt="icon"
            />
            <p
              className={`${checkSelected(v) ? 'text-[#2D2D2D]' : 'text-[#9E9E9E]'} font-medium leading-tight font-pretendard text-[12px] xl:text-base whitespace-nowrap`}
            >
              {v.label}
            </p>
          </div>
        );
      })}
    </OptionListRound>
  );
};

export default SelectRegionGroup;
