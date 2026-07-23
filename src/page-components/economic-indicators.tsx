import PageLayOut from '@/components/common/page-layout';
import InfoTopLineBox from '@/components/common/component-layout/info/info-top-line-box';
import MainBasicBox from '@/components/common/component-layout/box/main-basic-box';
import TitleBox from '@/components/common/atom/title/title-box';
import LineDivider from '@/components/common/atom/line/line-divider';
import GdpLineChart from '@/components/chart/gdp-line-chart';
import EsiLineChart from '@/components/chart/esi-line-chart';
import { noMobileView, mobileView } from '@/lib/utils';

const EconomicIndicators = () => {
  return (
    <PageLayOut.Container>
      <InfoTopLineBox text="지금 한국 경제, 숫자로 한눈에 보기" />
      <MainBasicBox>
        <TitleBox
          title="GDP : 대한민국 국내총생산"
          mobileTitle="GDP : 대한민국 국내총생산"
          subText="우리나라 경제의 ‘전체 크기’를 볼 수 있어요"
          tootipPositionProps={{ x: 30, y: -20 }}
          tooltipText={
            <div>
              <h1 className="mb-1.5 text-[#000] text-[13px] lg:text-base not-italic font-semibold leading-[120%]">
                GDP는 한 나라에서 만들어진 모든 ‘가치’를 더한 숫자예요.
              </h1>
              <p className="text-[#000] text-[13px] lg:text-base not-italic font-normal leading-[130%]">
                경제가 얼마나 성장하고 있는지를 보여주는 가장 기본적인 지표죠.
                <br />
                예를 들어, 그래프가 꾸준히 올라가면 경제가 성장 중이라는
                뜻이에요.
              </p>
            </div>
          }
        />
        <LineDivider css={noMobileView} />
        <LineDivider
          css={`
            ${mobileView} h-[1px] my-3.5
          `}
        />
        <GdpLineChart />
      </MainBasicBox>
      <MainBasicBox css="xs:mt-5">
        <TitleBox
          title="ESI : 경제심리지수"
          mobileTitle="ESI : 경제심리지수"
          subText="사람들의 ‘경제에 대한 자신감’을 보여주는 지표예요"
          tootipPositionProps={{ x: 25, y: -25 }}
          tooltipText={
            <div>
              <h1 className="mb-1.5 text-[#000] text-[13px] lg:text-base not-italic font-semibold leading-[120%]">
                경제심리지수는 기업과 소비자가 ‘경제를 어떻게 느끼는지’를
                보여주는 숫자예요.
              </h1>
              <ul className="ml-6 text-[#000] text-[13px] lg:text-base not-italic font-normal leading-[130%]">
                <li className="list-disc">
                  100 이상이면 ‘경제가 좋아질 거야!’ 라는 낙관적 심리
                </li>
                <li className="list-disc">
                  100 이하이면 ‘지금 좀 불안한데…’ 라는 신중한 분위기
                </li>
              </ul>
            </div>
          }
        />
        <LineDivider css={noMobileView} />
        <LineDivider
          css={`
            ${mobileView} h-[1px] my-3.5
          `}
        />
        <EsiLineChart />
      </MainBasicBox>
    </PageLayOut.Container>
  );
};

export default EconomicIndicators;
