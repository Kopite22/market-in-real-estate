import PageLayOut from '@/components/common/page-layout';
import InfoTopLineBox from '@/components/common/component-layout/info/info-top-line-box';
import MainBasicBox from '@/components/common/component-layout/box/main-basic-box';
import TitleBox from '@/components/common/atom/title/title-box';
import LineDivider from '@/components/common/atom/line/line-divider';
import HousingAffordabilityLineChart from '@/components/chart/housing-affordability-line-chart';
import UnsoldHousingStatusLineChart from '@/components/chart/unsold-housing-status-line-chart';
import { noMobileView, mobileView } from '@/lib/utils';

const MarketIndicators = () => {
  return (
    <PageLayOut.Container>
      <InfoTopLineBox text="지금 부동산 시장, 숫자로 읽어보세요" />
      <MainBasicBox>
        <TitleBox
          title="지역별 주택 구입 부담 한눈에 보기"
          mobileTitle="지역별 주택 구입 부담지수"
          subText="내가 살고 싶은 지역, 지금 사도 괜찮을까?"
          tootipPositionProps={{ x: 30, y: -25 }}
          tooltipText={
            <div>
              <h1 className="mb-1.5 text-[#000] text-[13px] lg:text-base not-italic font-semibold leading-[120%]">
                ‘주택 구입 부담지수’가 뭐예요?
              </h1>
              <p className="mb-2 text-[#000] text-[13px] lg:text-base not-italic font-normal leading-[130%]">
                한마디로 말해, ‘이 지역에서 집 사는 게 얼마나 버거운지’를
                보여주는 지표예요. <br />
                소득이 중간인 가구가 표준 주택을 살 때 부담이 얼마나 되는지를
                계산한 거예요. (출처 : 주택금융공사)
              </p>
              <ul className="flex gap-[10px] justify-center items-center">
                <li className="py-1.5 px-4 rounded-[100px] bg-white text-[#000] text-[13px] lg:text-base not-italic font-normal leading-[120%]">
                  지수가 높으면: 소득 대비 부담이 커요.
                </li>
                <li className="py-1.5 px-4 rounded-[100px] bg-white text-[#000] text-[13px] lg:text-base not-italic font-normal leading-[120%]">
                  지수가 낮으면: 상대적으로 여유 있게 구입할 수 있어요.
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
        <HousingAffordabilityLineChart />
      </MainBasicBox>
      <MainBasicBox css="xs:mt-5">
        <TitleBox
          title="미분양 주택 현황"
          mobileTitle="미분양 주택 현황"
          subText="아직 ‘주인을 찾지 못한 집’의 수를 보여줘요"
          tootipPositionProps={{ x: 25, y: -20 }}
          tooltipText={
            <div>
              <h1 className="mb-1.5 text-[#000] text-[13px] lg:text-base not-italic font-semibold leading-[120%]">
                미분양 주택은 지어진 뒤 아직 팔리지 않은 집을 뜻해요.
              </h1>
              <div className="text-[#000] text-[13px] lg:text-base not-italic font-normal leading-[130%]">
                이 수치가 늘어나면 공급이 많거나, 구매심리가 약하다는 신호로 볼
                수 있어요.
                <br />
                반대로 줄어든다면 시장이 점점 활기를 되찾는다는 뜻이에요.
              </div>
            </div>
          }
        />
        <LineDivider css={noMobileView} />
        <LineDivider
          css={`
            ${mobileView} h-[1px] my-3.5
          `}
        />
        <UnsoldHousingStatusLineChart />
      </MainBasicBox>
    </PageLayOut.Container>
  );
};

export default MarketIndicators;
