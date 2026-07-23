import OptionListRound from '../../component-layout/option-list/option-list-round';

const SelectSingle = ({
  value,
  selectedValue,
  optionList,
}: {
  value: any;
  selectedValue: any;
  optionList: any[] | undefined;
}) => {
  return (
    <OptionListRound>
      <select value={value} onChange={(e) => selectedValue(e.target.value)}>
        {optionList &&
          optionList.map((o: any, i: number) => {
            return (
              <option
                key={'SelectSingle' + i}
                value={o}
                className="text-[#2D2D2D] text-base leading-[100%] font-pretendard text-[0.77rem] xs:font-medium"
              >
                {o} m²
              </option>
            );
          })}
      </select>
    </OptionListRound>
  );
};

export default SelectSingle;
