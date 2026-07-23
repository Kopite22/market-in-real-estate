import { useState } from 'react';
import { icons } from '@/assets/icons';
import { InputValue } from '@/types/pages/input';
import { RealEstateSearchData } from '@/types/pages/map';

const InputSearchBox = ({
  dataSearch,
  onClickDataSearchOne,
  handleInputEnter,
}: {
  dataSearch?: any;
  onClickDataSearchOne?: any;
  handleInputEnter: (value: InputValue) => void;
}) => {
  const [value, setValue] = useState<InputValue>('');

  return (
    <div
      className={`left-1/2 -translate-x-1/2 w-[90%] xs:left-10 xs:-translate-x-0 max-w-[432px] flex flex-col justify-center ${dataSearch?.length > 0 ? 'rounded-[20px] border-2 border-white pt-6' : 'rounded-[100px] border-2 border-[#006AEB]'}`}
      style={{
        position: 'absolute',
        top: 20,
        zIndex: 10,
        backgroundColor: '#FFF',
        boxShadow: '0 0 20px 0 rgba(0, 0, 0, 0.25)',
      }}
    >
      {dataSearch?.length > 0 ? (
        <div>
          <div className="flex justify-between pb-5 border-b-[1.5px] border-b-[#E9E9E9]">
            <div className="flex items-center">
              <img
                className="ml-5 mr-3"
                src={icons.arrowPre}
                alt="in the past icon"
                onClick={() => {
                  setValue('');
                  handleInputEnter('');
                }}
              />
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleInputEnter(value);
                  }
                }}
                placeholder="아파트명을 검색해보세요."
                className="placeholder-[#A5A5A5] text-base not-italic font-medium leading-[100%]"
              />
            </div>
            <img
              className="mr-5"
              src={icons.iconXFullGray}
              alt="search icon"
              onClick={() => {
                setValue('');
                handleInputEnter('');
              }}
            />
          </div>
          {dataSearch[0] == 'NONE' ? (
            <div className="h-[500px] max-h-[75vh] flex flex-col items-center justify-center">
              <img src={icons.homeSold} alt="no data" />
              <p className="text-[#717171] text-center text-base not-italic font-semibold leading-[150%]">
                아파트명을 검색해
                <br />
                원하는 단지의 매물정보를 확인하세요
              </p>
            </div>
          ) : (
            <ul className="my-2 mx-5  max-h-[75vh] overflow-auto ">
              {dataSearch.map((v: RealEstateSearchData, i: number) => {
                return (
                  <li
                    key={'real estate search data' + i}
                    className={`flex py-3.5 ${dataSearch.length - 1 !== i && 'border-b-[1.5px] border-b-[#E9E9E9]'} `}
                    onClick={() => onClickDataSearchOne(v)}
                  >
                    <img
                      className="mr-2.5"
                      src={icons.iconHomeGray}
                      alt="icon"
                    />
                    <div className="flex-col">
                      <h5 className="text-[#000] text-base not-italic font-medium leading-[100%]">
                        {value !== undefined &&
                        value !== null &&
                        v?.name !== undefined &&
                        v?.name !== null &&
                        v?.name.toString().includes(value.toString()) &&
                        value.toString() !== '' ? (
                          <>
                            {v?.name
                              .toString()
                              .split(new RegExp(`(${value.toString()})`, 'gi'))
                              .map((part: string, idx: number) =>
                                part.toString().toLowerCase() ===
                                value.toString().toLowerCase() ? (
                                  <span
                                    key={idx}
                                    className="text-[#006AEB] text-base not-italic font-medium leading-[100%]"
                                  >
                                    {part}
                                  </span>
                                ) : (
                                  <span key={idx}>{part}</span>
                                )
                              )}
                          </>
                        ) : (
                          v?.name
                        )}
                      </h5>
                      <p className="mt-[8px] text-[10px] text-[#A0A0A0]">
                        {v?.address}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ) : (
        <div>
          <div className="flex">
            <img
              className="my-3.5 ml-5 mr-3"
              src={icons.iconSearch}
              alt="search icon"
            />
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleInputEnter(value);
                }
              }}
              placeholder="아파트명을 검색해보세요."
              className="placeholder-[#A5A5A5] text-base not-italic font-medium leading-[100%]"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default InputSearchBox;
