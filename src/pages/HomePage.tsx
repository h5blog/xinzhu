import Footer from "../components/Footer";
import { homeDetailCtaClassName } from "../constants/homeDetailCta";
import { introBody18ClassName } from "../constants/typography";
import Navbar from "../components/Navbar";
import { lazy, Suspense } from "react";
import Team from "../components/Team";
import { Link } from "react-router-dom";
import homeBannerAvif from "../images/home-banner.opt.avif";
import homeBannerWebp from "../images/home-banner.opt.webp";
import homeBannerJpg from "../images/home-banner.opt.jpg";
import homeBanner1xAvif from "../images/home-banner-1x.opt.avif";
import homeBanner1xWebp from "../images/home-banner-1x.opt.webp";
import homeBanner1xJpg from "../images/home-banner-1x.opt.jpg";
import techBgAvif from "../images/tech-bg.opt.avif";
import techBgWebp from "../images/tech-bg.opt.webp";
import techBgJpg from "../images/tech-bg.opt.jpg";
import homeTechIconAvif from "../images/home-tech-icon.opt.avif";
import homeTechIconWebp from "../images/home-tech-icon.opt.webp";
import homeTechIconJpg from "../images/home-tech-icon.opt.jpg";
import homeTechIcon1xAvif from "../images/home-tech-icon-1x.opt.avif";
import homeTechIcon1xWebp from "../images/home-tech-icon-1x.opt.webp";
import homeTechIcon1xJpg from "../images/home-tech-icon-1x.opt.jpg";

const Partners = lazy(() => import("../components/Partners"));

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#363636]">
      <Navbar />
      <main>
      {/* home-banner：稿 1920×461；1×1920w + 2×3840w，picture 按宽度/DPR 选用 */}
      <section className="relative aspect-[1920/461] w-full overflow-hidden" data-name="banner-wrap">
        <picture className="absolute inset-0 block h-full w-full">
          <source
            type="image/avif"
            srcSet={`${homeBanner1xAvif} 1920w, ${homeBannerAvif} 3840w`}
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet={`${homeBanner1xWebp} 1920w, ${homeBannerWebp} 3840w`}
            sizes="100vw"
          />
          <img
            src={homeBanner1xJpg}
            srcSet={`${homeBanner1xJpg} 1920w, ${homeBannerJpg} 3840w`}
            sizes="100vw"
            alt=""
            className="h-full w-full object-cover object-center"
            width={1920}
            height={461}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            data-name="banner"
            data-node-id="297:83"
          />
        </picture>
      </section>
      <section>
        <div className="relative overflow-hidden bg-[#F6F6F6]">
          {/* 背景随区块增高铺满；内容撑开外层高度，图用 cover 避免露底 */}
          {/* tech-bg：稿 1920×583；1×1920w + AVIF/WebP/JPEG */}
          <div className="relative min-h-0 w-full">
            <picture className="pointer-events-none absolute inset-0 z-0 block h-full w-full">
              <source srcSet={techBgAvif} type="image/avif" />
              <source srcSet={techBgWebp} type="image/webp" />
              <img
                src={techBgJpg}
                alt=""
                width={1920}
                height={583}
                className="block h-full w-full object-cover object-center"
                sizes="100vw"
                loading="eager"
                fetchPriority="low"
                decoding="async"
              />
            </picture>
            <div className="relative z-10 flex w-full min-w-0 flex-col">
              <h2 className="relative pt-[37px] lg:pt-[1.9271vw] text-center font-['PingFang_SC'] text-[30px] font-semibold leading-tight text-[#f96d01] md:text-[36px] lg:text-[28px]">
                AI解决方案核心技术驱动力
              </h2>
              {/** 左侧 home-tech-icon 538×347@1920；AVIF/WebP/JPEG + srcset 减体积 */}
              {/** 上距：收紧 h2→配图；正文列 lg 顶距加大，拉开 h2→首段；竖排再加大图与文间隙 */}
              <div className="relative z-10 mx-auto box-border w-[min(calc(100%-24px),calc(100vw*1200/1920))] px-4 pb-[max(28px,calc(100vw*50/1920))] pt-[14px] sm:px-5 lg:px-0 lg:pb-[max(32px,calc(100vw*56/1920))] lg:pt-[0.8333vw]">
                <div className="flex min-h-0 w-full flex-col items-stretch gap-12 lg:flex-row lg:items-start lg:gap-[clamp(1rem,calc(100vw*40/1920),2.5rem)]">
                  <picture className="mx-auto block aspect-[538/347] w-full max-w-[min(538px,calc(100vw*538/1920))] shrink-0 lg:mx-0">
                    <source
                      type="image/avif"
                      srcSet={`${homeTechIcon1xAvif} 538w, ${homeTechIconAvif} 1076w`}
                      sizes="(max-width: 1023px) min(calc(100vw - 48px), 538px), min(538px, calc(100vw * 538 / 1920))"
                    />
                    <source
                      type="image/webp"
                      srcSet={`${homeTechIcon1xWebp} 538w, ${homeTechIconWebp} 1076w`}
                      sizes="(max-width: 1023px) min(calc(100vw - 48px), 538px), min(538px, calc(100vw * 538 / 1920))"
                    />
                    <img
                      src={homeTechIcon1xJpg}
                      srcSet={`${homeTechIcon1xJpg} 538w, ${homeTechIconJpg} 1076w`}
                      sizes="(max-width: 1023px) min(calc(100vw - 48px), 538px), min(538px, calc(100vw * 538 / 1920))"
                      width={538}
                      height={347}
                      alt=""
                      decoding="async"
                      loading="lazy"
                      fetchPriority="low"
                      className="block h-auto w-full object-contain"
                    />
                  </picture>
                  <div className="mt-12 flex min-w-0 flex-1 flex-col gap-[max(12px,calc(100vw*32/1920))] lg:mt-0 lg:pt-[clamp(52px,calc(100vw*76/1920),92px)]">
                    <div
                      className={`w-full max-w-[min(671px,100%)] text-pretty indent-[2em] text-black text-justify sm:text-justify lg:max-w-[min(calc(100vw*671/1920),100%)] ${introBody18ClassName}`}
                    >
                      强化学习、生成式模型、自进化智能体、算子学习等前沿技术为核心，构建“物理 + 数据”双轮驱动的技术体系，打造面向聚变装置的智能诊断、动态预测、实时控制与辅助设计能力，最终形成聚变电站的智能操作系统——终极能源的智慧大脑。
                    </div>
                    <div className="text-left">
                      <Link
                        to="/tech"
                        data-node-id="838:1351"
                        className={homeDetailCtaClassName}
                      >
                        查看详情
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
        <Team />
        <Suspense fallback={<div className="h-[900px] w-full bg-white" />}>
          <Partners />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
