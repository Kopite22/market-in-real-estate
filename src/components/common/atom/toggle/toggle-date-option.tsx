import { useEffect, useState } from 'react';
import LikeToggleList from './like-toggle-list';

type ToggleDateOptionProps = {
  selected: number;
  setSelected: (value: number) => void;
  labelList?: string[];
};

const ToggleDateOption = ({
  selected,
  setSelected,
  labelList = ['10년보기', '전체보기'],
}: ToggleDateOptionProps) => {
  useEffect(() => {}, [selected]);

  return (
    <LikeToggleList
      labelList={labelList}
      selected={selected}
      handleSelected={(index: number) => setSelected(index + 1)}
    />
  );
};

export default ToggleDateOption;
