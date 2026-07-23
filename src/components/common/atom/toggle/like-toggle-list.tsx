const LikeToggleList = ({
  labelList,
  selected,
  handleSelected,
}: {
  labelList: string[];
  selected: any;
  handleSelected: any;
}) => {
  return (
    <ul className="flex p-1 bg-[#F0F0F0] rounded-[100px] items-center gap-[6px] xs:gap-[10px]">
      {labelList.map((_label, i) => {
        return (
          <li
            key={'likeToggle' + _label}
            className={`py-1 px-3 text-center not-italic font-medium leading-tight text-[0.81rem] xs:text-base whitespace-nowrap ${
              selected == i + 1
                ? 'text-[#FFF] rounded-[100px] bg-[#006AEB]'
                : 'text-[#6A6A6A]'
            }`}
            role="button"
            onClick={() => handleSelected(i)}
            onKeyDown={(e) => {
              e.key === 'Enter' || (e.key === ' ' && handleSelected(i));
            }}
          >
            {_label}
          </li>
        );
      })}
    </ul>
  );
};

export default LikeToggleList;
