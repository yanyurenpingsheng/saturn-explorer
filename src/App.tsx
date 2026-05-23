import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import titanImage from './assets/moons/titan.webp';
import enceladusImage from './assets/moons/enceladus.webp';
import mimasImage from './assets/moons/mimas.webp';
import iapetusImage from './assets/moons/iapetus.webp';
import rheaImage from './assets/moons/rhea.webp';
import dioneImage from './assets/moons/dione.webp';

type MoonName = 'Titan' | 'Enceladus' | 'Mimas' | 'Iapetus' | 'Rhea' | 'Dione';

interface MoonInfo {
  name: MoonName;
  intro: string;
  features: string[];
  life: string;
  landmark: string;
  image: string;
  imageAlt: string;
  orbitWidth: number;
  orbitHeight: number;
  startAngle: number;
  duration: number;
  delay: number;
  size: number;
  color: string;
  glow: string;
  landmarkPalette: [string, string, string];
}

interface MissionState {
  id: number;
  moon: MoonInfo;
  targetX: number;
  targetY: number;
  midX: number;
  midY: number;
  angle: number;
}

const moons: MoonInfo[] = [
  {
    name: 'Titan',
    intro: '土星最大的卫星，拥有厚重大气、液态甲烷湖与橙色雾霾，也是 Dragonfly 探测任务的目的地。',
    features: ['厚大气', '液态甲烷湖', '橙色雾霾', 'Dragonfly 探测任务'],
    life: '可能存在复杂有机化学反应，地下海洋也让它成为重要的生命探索目标。',
    landmark: '一座漂浮在 Kraken Mare 甲烷海边缘的观测塔，塔身被橙色雾霾与冷蓝雷达光切开。',
    image: titanImage,
    imageAlt: 'Titan 橙色雾霾与甲烷海岸边的未来观测塔',
    orbitWidth: 720,
    orbitHeight: 370,
    startAngle: 24,
    duration: 56,
    delay: -18,
    size: 24,
    color: '#f2a23a',
    glow: '#ffb55f',
    landmarkPalette: ['#ff9b35', '#43245f', '#061b38'],
  },
  {
    name: 'Enceladus',
    intro: '明亮的冰壳之下可能藏着全球性地下海洋，南极喷泉不断把冰粒与水汽抛向太空。',
    features: ['冰壳', '地下海洋', '南极喷泉', '潜在宜居'],
    life: '潜在宜居性很高，喷泉物质让科学家可以间接采样地下海洋。',
    landmark: '南极虎纹裂缝上方的冰晶拱门，喷泉像蓝白色光柱一样冲入黑暗太空。',
    image: enceladusImage,
    imageAlt: 'Enceladus 冰壳裂缝与南极喷泉的幻想地标',
    orbitWidth: 500,
    orbitHeight: 270,
    startAngle: 142,
    duration: 38,
    delay: -8,
    size: 17,
    color: '#bff6ff',
    glow: '#7be9ff',
    landmarkPalette: ['#7cf7ff', '#1c5b87', '#08111f'],
  },
  {
    name: 'Mimas',
    intro: '一颗布满陨石坑的小卫星，巨大的 Herschel 陨石坑让它看起来像科幻中的死亡之星。',
    features: ['巨大陨石坑', '死亡之星外观', '低密度冰岩天体'],
    life: '目前不被认为是生命候选地，但它的撞击历史极具研究价值。',
    landmark: 'Herschel 陨石坑边缘的环形基地，巨坑中央峰像一根冷灰色天线刺向星空。',
    image: mimasImage,
    imageAlt: 'Mimas 巨大 Herschel 陨石坑边缘的科幻基地',
    orbitWidth: 360,
    orbitHeight: 190,
    startAngle: 315,
    duration: 30,
    delay: -4,
    size: 15,
    color: '#d7d9e2',
    glow: '#f0f5ff',
    landmarkPalette: ['#d8dce8', '#6b7285', '#111827'],
  },
  {
    name: 'Iapetus',
    intro: '拥有黑白双色表面与醒目的赤道山脊，是土星系统中最奇异的卫星之一。',
    features: ['黑白双色表面', '赤道山脊', '强烈明暗反差'],
    life: '表面极冷且环境严酷，目前生命可能性很低。',
    landmark: '沿赤道山脊建造的双面棱镜城，一侧吸收星光，一侧反射出苍白的冰辉。',
    image: iapetusImage,
    imageAlt: 'Iapetus 黑白双色表面与赤道山脊上的幻想城市',
    orbitWidth: 650,
    orbitHeight: 330,
    startAngle: 218,
    duration: 68,
    delay: -31,
    size: 21,
    color: '#f3f4f7',
    glow: '#b58cff',
    landmarkPalette: ['#f2f2f5', '#171421', '#603d9c'],
  },
  {
    name: 'Rhea',
    intro: '土星第二大卫星，表面冰冷且多陨石坑，像一枚古老而安静的冰质档案。',
    features: ['冰冷表面', '多陨石坑', '土星第二大卫星'],
    life: '生命可能性较低，但冰质地壳记录着早期土星系统的演化线索。',
    landmark: '横跨古老陨石坑平原的极光栈桥，薄薄尘埃在低重力下悬浮成银色雾带。',
    image: rheaImage,
    imageAlt: 'Rhea 冰冷陨石坑平原上的紫蓝色极光桥',
    orbitWidth: 580,
    orbitHeight: 305,
    startAngle: 84,
    duration: 48,
    delay: -24,
    size: 20,
    color: '#c8d6ea',
    glow: '#9dbdff',
    landmarkPalette: ['#a9c7ff', '#37456b', '#0c1021'],
  },
  {
    name: 'Dione',
    intro: '冰崖和明亮裂纹地貌纵横表面，部分迹象暗示其内部可能仍保有地下海洋。',
    features: ['冰崖', '裂纹地貌', '可能有地下海洋迹象'],
    life: '如果地下海洋存在，它可能具备基础的宜居条件，但仍需要更多证据。',
    landmark: '裂纹冰崖之间的悬浮测绘站，透明舷窗映出土星环的淡紫色弧线。',
    image: dioneImage,
    imageAlt: 'Dione 冰崖裂纹与悬浮测绘站的科幻景观',
    orbitWidth: 440,
    orbitHeight: 235,
    startAngle: 268,
    duration: 42,
    delay: -15,
    size: 16,
    color: '#dce8ff',
    glow: '#80aaff',
    landmarkPalette: ['#dce8ff', '#657fc6', '#11143a'],
  },
];

function App() {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const missionCounter = useRef(0);
  const [mission, setMission] = useState<MissionState | null>(null);
  const [selectedMoon, setSelectedMoon] = useState<MoonInfo | null>(null);
  const [panelMoon, setPanelMoon] = useState<MoonInfo | null>(null);

  useEffect(() => {
    if (!mission) {
      return;
    }

    setPanelMoon(null);
    const timer = window.setTimeout(() => {
      setPanelMoon(mission.moon);
    }, 2250);

    return () => window.clearTimeout(timer);
  }, [mission]);

  const launchMission = (event: MouseEvent<HTMLButtonElement>, moon: MoonInfo) => {
    const scene = sceneRef.current;

    if (!scene) {
      return;
    }

    const sceneBox = scene.getBoundingClientRect();
    const targetBox = event.currentTarget.getBoundingClientRect();
    const targetX = targetBox.left + targetBox.width / 2 - (sceneBox.left + sceneBox.width / 2);
    const targetY = targetBox.top + targetBox.height / 2 - (sceneBox.top + sceneBox.height / 2);
    const distance = Math.hypot(targetX, targetY);
    const curve = Math.min(120, distance * 0.24);
    const midX = targetX * 0.55 - (targetY / Math.max(distance, 1)) * curve;
    const midY = targetY * 0.55 + (targetX / Math.max(distance, 1)) * curve;
    const angle = Math.atan2(targetY, targetX) * (180 / Math.PI) + 90;

    missionCounter.current += 1;
    setSelectedMoon(moon);
    setMission({
      id: missionCounter.current,
      moon,
      targetX,
      targetY,
      midX,
      midY,
      angle,
    });
  };

  return (
    <main className="app-shell">
      <div className="stars stars-far" />
      <div className="stars stars-near" />
      <div className="nebula nebula-one" />
      <div className="nebula nebula-two" />

      <section className="space-stage" ref={sceneRef} aria-label="Saturn Explorer interactive map">
        <header className="mission-header">
          <p className="eyebrow">SATURN SYSTEM / DEEP ORBIT HUD</p>
          <h1>Saturn Explorer</h1>
        </header>

        <div className="orbit-field">
          {moons.map((moon) => {
            const orbitStyle = {
              '--orbit-w': `clamp(${Math.round(moon.orbitWidth * 0.58)}px, ${Math.round(
                moon.orbitWidth / 12,
              )}vw, ${moon.orbitWidth}px)`,
              '--orbit-h': `clamp(${Math.round(moon.orbitHeight * 0.72)}px, ${Math.round(
                moon.orbitHeight / 9,
              )}vw, ${moon.orbitHeight}px)`,
              '--duration': `${moon.duration}s`,
              '--delay': `${moon.delay}s`,
              '--start-angle': `${moon.startAngle}deg`,
              '--end-angle': `${moon.startAngle + 360}deg`,
              '--label-start-angle': `${-moon.startAngle}deg`,
              '--label-end-angle': `${-(moon.startAngle + 360)}deg`,
              '--moon-size': `${moon.size}px`,
              '--moon-color': moon.color,
              '--moon-glow': moon.glow,
            } as CSSProperties & Record<string, string>;

            return (
              <div className="orbit" key={moon.name} style={orbitStyle}>
                <div className="orbit-spinner">
                  <button
                    className={`moon-button ${selectedMoon?.name === moon.name ? 'is-active' : ''}`}
                    type="button"
                    aria-label={`Launch rocket to ${moon.name}`}
                    onClick={(event) => launchMission(event, moon)}
                  >
                    <span className="moon-dot" />
                    <span className="moon-label">{moon.name}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="saturn-system" aria-hidden="true">
          <div className="saturn-glow" />
          <div className="saturn-ring saturn-ring-back" />
          <div className="saturn" />
          <div className="saturn-ring saturn-ring-front" />
        </div>

        {mission && (
          <div className="flight-layer" key={mission.id} aria-hidden="true">
            <svg className="flight-path" focusable="false">
              <path d={`M 0 0 Q ${mission.midX} ${mission.midY} ${mission.targetX} ${mission.targetY}`} pathLength="1" />
            </svg>
            <span className="launch-flash" />
            <div
              className="rocket"
              style={
                {
                  '--target-x': `${mission.targetX}px`,
                  '--target-y': `${mission.targetY}px`,
                  '--mid-x': `${mission.midX}px`,
                  '--mid-y': `${mission.midY}px`,
                  '--early-x': `${mission.midX * 0.26}px`,
                  '--early-y': `${mission.midY * 0.26}px`,
                  '--rocket-angle': `${mission.angle}deg`,
                } as CSSProperties & Record<string, string>
              }
            >
              <span className="rocket-window" />
              <span className="rocket-flame" />
            </div>
          </div>
        )}

        {panelMoon && (
          <aside className="info-panel" aria-live="polite">
            <button className="panel-close" type="button" aria-label="Close moon data" onClick={() => setPanelMoon(null)}>
              ×
            </button>
            <div className="panel-content">
              <div className="panel-copy">
                <p className="panel-kicker">TARGET ACQUIRED</p>
                <h2>{panelMoon.name}</h2>
                <p className="panel-intro">{panelMoon.intro}</p>

                <div className="data-block">
                  <span className="data-label">特点</span>
                  <div className="feature-grid">
                    {panelMoon.features.map((feature) => (
                      <span key={feature}>{feature}</span>
                    ))}
                  </div>
                </div>

                <div className="data-block">
                  <span className="data-label">是否可能存在生命</span>
                  <p>{panelMoon.life}</p>
                </div>

                <div className="data-block">
                  <span className="data-label">独特地标</span>
                  <p>{panelMoon.landmark}</p>
                </div>
              </div>

              <figure className="landmark-image">
                <img src={panelMoon.image} alt={panelMoon.imageAlt} />
                <div className="landmark-scanline" />
                <figcaption>{panelMoon.name} FANTASY LANDMARK</figcaption>
              </figure>
            </div>
          </aside>
        )}
      </section>
    </main>
  );
}

export default App;
