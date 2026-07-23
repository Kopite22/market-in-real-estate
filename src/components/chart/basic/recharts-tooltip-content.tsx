'use client';

import {
  formatToKoreanDate,
  formatDateYYMMDD,
  formatCurrencyKRW,
} from '@/lib/fn';

const RechartsTooltipContent = ({
  active,
  payload,
  label,
  labelTootip,
}: any) => {
  if (!active || !payload || !payload.length) return;
  return (
    <div
      style={{
        color: '#fff',
        alignItems: 'center',
        fontSize: '14px',
        fontFamily: 'Pretendard',
        fontStyle: 'normal',
        backgroundColor: '#2C4562',
        borderRadius: '12px',
        padding: '13px 17px',
        minWidth: '140px', // ★ 고정 너비
      }}
    >
      {labelTootip?.title == 'M' ? (
        <div style={{ fontWeight: 600 }}>{formatToKoreanDate(label)}</div>
      ) : labelTootip?.title == 'D' ? (
        <div style={{ fontWeight: 600 }}>{formatDateYYMMDD(label)}</div>
      ) : (
        <div style={{ fontWeight: 600 }}>
          {label}
          {labelTootip?.title}
        </div>
      )}

      {payload.map((entry: any, idx: number) => (
        <div
          key={idx}
          style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              backgroundColor: entry.color,
              borderRadius: '50%',
              display: 'inline-block',
              marginRight: 6,
            }}
          />
          <span style={{ fontWeight: 500, marginRight: 10 }}>
            {entry.name && entry.name !== entry.dataKey
              ? entry.name
              : Array.isArray(labelTootip?.value)
              ? labelTootip.value[idx]
              : labelTootip?.value}
          </span>
          <span style={{ fontWeight: 500 }}>
            {formatCurrencyKRW(
              entry.value,
              labelTootip?.unitSize,
              labelTootip?.splitUnitSize,
              labelTootip?.unitSizeText
            )}
          </span>
        </div>
      ))}
    </div>
  );
};

export default RechartsTooltipContent;
