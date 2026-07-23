import LineDivider from '../common/atom/line/line-divider';
import { noMobileView, mobileView } from '@/lib/utils';

const AiCommentBox = () => {
  return (
    <div>
      <p
        className={`${noMobileView} text-[#6A6A6A] font-medium text-base leading-[100%] font-pretendard pb-3`}
      >
        AI가 읽어주는 요즘 부동산 흐름
      </p>
      <h1 className="text-black font-pretendard leading-[100%] text-lg font-semibold xs:text-[30px] xs:font-bold">
        AI 투자 인사이트
      </h1>
      <LineDivider css={`h-[1px]`} />
      <div className="border border-[#006AEB] rounded-2xl bg-[#F0F8FF] mb-5 p-5 xs:py-8 xs:px-10 ">
        <p className="text-[#006AEB] font-pretendard font-semibold leading-[150%] pb-2.5 text-[0.94rem] xs:text-base">
          2025년 부동산 시장은 금리 인하 기대와 공급 부족이 함께 영향을 주고
          있어요. 지역별로 차이가 크기 때문에, 투자 목적에 맞게 전략을 나누는 게
          중요해요.
        </p>
        <ul className="list-disc ml-5  text-[0.94rem] xs:text-base">
          <li>
            <h3 className="font-semibold">안정적으로 투자하고 싶다면?</h3>
            <p className="font-normal">
              수도권 신축이나 정비사업이 활발한 지역을 살펴보세요.
            </p>
          </li>
          <li>
            <h3 className="font-semibold">위험을 줄이고 싶다면?</h3>
            <p className="font-normal">
              대출 규제나 정부 정책 변화를 꾸준히 체크하는 게 좋아요.
            </p>
          </li>
        </ul>
      </div>
      <p className="text-black/[0.5] not-italic font-normal text-[0.81rem] leading-[145%] xs:text-base xs:leading-[100%]">
        ※ 본 내용은 공개된 자료를 기반으로 한 일반 분석이며, 투자 판단의
        참고용입니다. 최종 결정은 꼭 본인의 상황과 판단을 바탕으로 해주세요.
      </p>
    </div>
  );
};

export default AiCommentBox;
