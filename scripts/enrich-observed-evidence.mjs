import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'data');

const read = (f) => JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), 'utf8'));
const write = (f, d) => fs.writeFileSync(path.join(DATA_DIR, f), JSON.stringify(d, null, 2) + '\n', 'utf8');

const testRecords = read('test-records.json');
const imageManifest = read('image-evidence-manifest.json');
const availability = read('availability-records.json');

// Exact pixel-verified observations from the 17 PNGs and 2 Wuyou JPGs
const OBSERVED_METRICS = {
  sogo: {
    sampleCount: 63,
    latencyNote: '香港 RTT 14–23ms（HK11 0ms）；台湾 72–124ms；新加坡 51–82ms（SG10 HTTP 1823ms）；日本 78–89ms（JP01 HTTP 1999ms）；美国 171–179ms',
    speedNote: '香港平均 44.00–60.76 MB/s（HK11 为 0B）；日本 71.50–106.22 MB/s；新加坡 47.22–98.66 MB/s；美国 50.21–85.59 MB/s；马来01/02 为 0B；欧土泰韩 2.14–7.89 MB/s；UDP 全项 Unknown',
    regionBars: [
      { region: '香港', rttMs: 18, speedMBs: 54 },
      { region: '新加坡', rttMs: 65, speedMBs: 78 },
      { region: '日本', rttMs: 82, speedMBs: 92 },
      { region: '台湾', rttMs: 100, speedMBs: 45 },
      { region: '美国', rttMs: 175, speedMBs: 78 }
    ]
  },
  u1s1: {
    sampleCount: 62,
    latencyNote: '香港专线 RTT 15–20ms（HK16 92ms, HK20 191ms/HTTP 3561ms）；新加坡 53–70ms；日本 152–200ms（JP08 955ms）；美国 161–166ms',
    speedNote: '香港专线平均 96.14–106.84 MB/s；新加坡 17.35–107.52 MB/s；日本 80.83–110.16 MB/s；美国两极分化（5.37–67.63 MB/s）；韩国01 仅 61.34 KB/s；UDP 全项 Unknown',
    regionBars: [
      { region: '香港', rttMs: 18, speedMBs: 101 },
      { region: '新加坡', rttMs: 56, speedMBs: 94 },
      { region: '日本', rttMs: 185, speedMBs: 97 },
      { region: '台湾', rttMs: 135, speedMBs: 77 },
      { region: '美国', rttMs: 163, speedMBs: 21 }
    ]
  },
  yifan: {
    sampleCount: 55,
    latencyNote: '香港 RTT 16–24ms（HK09 101ms）；台湾 69–121ms；新加坡 54–59ms；日本 66–118ms；美国 160–162ms',
    speedNote: 'HK01 为 0B；HK02–20 平均 42.70–92.27 MB/s；台湾 25.82–82.81 MB/s；新加坡 29.08–89.00 MB/s；日本 26.45–86.53 MB/s；美国 61.12–81.67 MB/s；UDP 全项 Unknown',
    regionBars: [
      { region: '香港', rttMs: 21, speedMBs: 86 },
      { region: '新加坡', rttMs: 56, speedMBs: 53 },
      { region: '日本', rttMs: 74, speedMBs: 55 },
      { region: '台湾', rttMs: 96, speedMBs: 55 },
      { region: '美国', rttMs: 161, speedMBs: 74 }
    ]
  },
  ermao: {
    sampleCount: 63,
    latencyNote: '香港 RTT 24–31ms；台湾 100–132ms；新加坡 63–82ms；日本 77–90ms；美国 170–176ms',
    speedNote: '香港平均 66.94–91.19 MB/s；台湾 60.92–79.92 MB/s；图内明确含新加坡-01至10（72.49–88.44 MB/s）；日本 54.15–87.65 MB/s；美国 20.65–74.31 MB/s；英国01 483.00B、土耳其01 0B、泰国01 45.31KB/s',
    regionBars: [
      { region: '香港', rttMs: 27, speedMBs: 85 },
      { region: '新加坡', rttMs: 72, speedMBs: 82 },
      { region: '日本', rttMs: 81, speedMBs: 76 },
      { region: '台湾', rttMs: 121, speedMBs: 71 },
      { region: '美国', rttMs: 173, speedMBs: 61 }
    ]
  },
  guangnian: {
    sampleCount: 63,
    latencyNote: '香港 RTT 25–30ms（HK05 151ms）；台湾 101–244ms；新加坡 63–72ms（SG01/08 HTTP 1813/1821ms）；日本 76–101ms；美国 160–164ms',
    speedNote: '香港平均 43.14–95.57 MB/s；新加坡 87.40–95.69 MB/s；日本 15.27–90.16 MB/s；美国 1.16–38.23 MB/s；马来01/德国01 为 0B、马来02 52.65KB/s',
    regionBars: [
      { region: '香港', rttMs: 28, speedMBs: 80 },
      { region: '新加坡', rttMs: 66, speedMBs: 91 },
      { region: '日本', rttMs: 82, speedMBs: 76 },
      { region: '台湾', rttMs: 146, speedMBs: 48 },
      { region: '美国', rttMs: 161, speedMBs: 15 }
    ]
  },
  guangsu: {
    sampleCount: 54,
    latencyNote: '香港 RTT 14–33ms（HK20 201ms）；台湾 82–120ms；新加坡 51–138ms；日本 69–74ms；美国 161–163ms',
    speedNote: 'HK02 为 0B；HK03–19 平均 54.43–75.07 MB/s；台湾 8.40–61.07 MB/s；新加坡 55.35–73.13 MB/s；日本 60.15–67.56 MB/s；美国 54.20–71.58 MB/s',
    regionBars: [
      { region: '香港', rttMs: 20, speedMBs: 64 },
      { region: '新加坡', rttMs: 67, speedMBs: 62 },
      { region: '日本', rttMs: 72, speedMBs: 63 },
      { region: '台湾', rttMs: 98, speedMBs: 48 },
      { region: '美国', rttMs: 162, speedMBs: 59 }
    ]
  },
  quanqiu: {
    sampleCount: 63,
    latencyNote: '香港 RTT 14–22ms（HK05 89ms）；台湾 73–128ms；新加坡 49–63ms；日本 200–219ms；美国 158–165ms',
    speedNote: '香港平均 73.41–91.42 MB/s；台湾 72.86–80.12 MB/s；新加坡 13.81–83.44 MB/s；日本 64.16–83.79 MB/s（JP08 80.52KB/s）；美国 45.73–67.90 MB/s；泰国01 3.41KB/s',
    regionBars: [
      { region: '香港', rttMs: 17, speedMBs: 82 },
      { region: '新加坡', rttMs: 54, speedMBs: 67 },
      { region: '日本', rttMs: 205, speedMBs: 74 },
      { region: '台湾', rttMs: 104, speedMBs: 76 },
      { region: '美国', rttMs: 161, speedMBs: 59 }
    ]
  },
  kexin: {
    sampleCount: 55,
    latencyNote: '香港 RTT 24–34ms（HK01 104ms）；台湾 117–238ms；新加坡 63–89ms（SG03 HTTP 1829ms）；日本 87–201ms；美国 133–176ms',
    speedNote: '香港平均 28.64–53.40 MB/s；台湾 3.86–27.49 MB/s；新加坡 36.86–47.75 MB/s；日本 5.90–43.13 MB/s（JP07 12.61KB/s）；美国 688.93KB/s–20.28 MB/s；注：截图底部缺完整年月日，标为 review-required',
    regionBars: [
      { region: '香港', rttMs: 28, speedMBs: 39 },
      { region: '新加坡', rttMs: 71, speedMBs: 43 },
      { region: '日本', rttMs: 121, speedMBs: 30 },
      { region: '台湾', rttMs: 166, speedMBs: 19 },
      { region: '美国', rttMs: 169, speedMBs: 15 }
    ]
  },
  feimao: {
    sampleCount: 62,
    latencyNote: '香港专线 RTT 16–82ms；台湾 45–130ms；新加坡 51–163ms；日本 60–212ms；美国 162–174ms',
    speedNote: '最大速度列：香港 59.57–81.00 MB/s、新加坡 60.98–86.47 MB/s、日本 55.28–86.16 MB/s、美国 62.62–80.48 MB/s、泰国01 6.42 MB/s；注：原图平均速度列出现 561–735MB 高于最大速度的明显排版/小数位显示异常，需如实披露不得改写',
    regionBars: [
      { region: '香港', rttMs: 25, speedMBs: 67 },
      { region: '新加坡', rttMs: 92, speedMBs: 73 },
      { region: '日本', rttMs: 85, speedMBs: 67 },
      { region: '台湾', rttMs: 81, speedMBs: 73 },
      { region: '美国', rttMs: 165, speedMBs: 70 }
    ]
  },
  weitu: {
    sampleCount: 52,
    latencyNote: '香港BGP-IEPL RTT 19–30ms；台湾 110–215ms；日本 75–169ms；新加坡 60–282ms；美国 168–336ms',
    speedNote: '节点统一命名 ss-地区-BGP-IEPL；香港平均 40.75–65.38 MB/s；台湾 39.90–52.61 MB/s；日本 45.48–61.80 MB/s；新加坡 26.41–63.34 MB/s（SG07 0B）；美国 31.61–60.82 MB/s；马来01/02 为 0B',
    regionBars: [
      { region: '香港', rttMs: 24, speedMBs: 57 },
      { region: '新加坡', rttMs: 92, speedMBs: 42 },
      { region: '日本', rttMs: 91, speedMBs: 53 },
      { region: '台湾', rttMs: 138, speedMBs: 45 },
      { region: '美国', rttMs: 187, speedMBs: 50 }
    ]
  },
  yuzhou: {
    sampleCount: 50,
    latencyNote: 'TLS RTT：香港 91–121ms；台湾 151–179ms；新加坡 86–184ms；日本 137–144ms；美国 241–247ms（9Gbps 32线程 VLESS）',
    speedNote: '香港01 0.00B，香港02–15 平均 470.34–550.00 MB/s（FullCone）；新加坡 331–523 MB/s（SG07 9.60KB/s）；日本 22.38–169.86 MB/s；台湾 29.17–77.48 MB/s；美国 8.33–12.36 MB/s',
    regionBars: [
      { region: '香港', rttMs: 108, speedMBs: 530 },
      { region: '新加坡', rttMs: 106, speedMBs: 386 },
      { region: '日本', rttMs: 140, speedMBs: 103 },
      { region: '台湾', rttMs: 163, speedMBs: 54 },
      { region: '美国', rttMs: 243, speedMBs: 11 }
    ]
  },
  kuaili: {
    sampleCount: 50,
    latencyNote: 'TLS RTT：香港 98–202ms；新加坡 90–125ms；日本 131–146ms；台湾 152–391ms；美国 243–249ms（9Gbps 32线程 VLESS）',
    speedNote: '香港平均 505.02–550.88 MB/s（FullCone）；新加坡 145.87–419.59 MB/s（SG08 9.60KB/s）；日本 106.71–189.69 MB/s；台湾 47.48–90.39 MB/s；美国 8.63–13.89 MB/s',
    regionBars: [
      { region: '香港', rttMs: 117, speedMBs: 532 },
      { region: '新加坡', rttMs: 108, speedMBs: 315 },
      { region: '日本', rttMs: 136, speedMBs: 135 },
      { region: '台湾', rttMs: 225, speedMBs: 74 },
      { region: '美国', rttMs: 245, speedMBs: 11 }
    ]
  },
  xingdaomeng: {
    sampleCount: 55,
    latencyNote: '香港 RTT 25–107ms；台湾 129–259ms；新加坡 62–145ms；日本 79–107ms；美国 170–349ms（凌晨 01:48 CST）',
    speedNote: 'HK01 为 0B；HK02–20 平均 54.87–69.76 MB/s；台湾 5.89–46.25 MB/s；新加坡 8.22–65.87 MB/s；日本 25.91–53.87 MB/s；美国 14.20–33.64 MB/s',
    regionBars: [
      { region: '香港', rttMs: 42, speedMBs: 63 },
      { region: '新加坡', rttMs: 74, speedMBs: 49 },
      { region: '日本', rttMs: 89, speedMBs: 45 },
      { region: '台湾', rttMs: 202, speedMBs: 28 },
      { region: '美国', rttMs: 191, speedMBs: 22 }
    ]
  },
  jilian: {
    sampleCount: 63,
    latencyNote: '香港专线 RTT 24–290ms；台湾 89–230ms；新加坡 61–175ms；日本 172–316ms；美国 158–1787ms（22:46 CST 晚间）',
    speedNote: '香港专线01 为 0B，02–20 平均 34.87–98.95 MB/s；台湾 7.50–73.73 MB/s；新加坡 11.50–83.72 MB/s；日本 1.39–67.65 MB/s；美国 5.19–73.05 MB/s；德国01 42.50KB/s',
    regionBars: [
      { region: '香港', rttMs: 82, speedMBs: 81 },
      { region: '新加坡', rttMs: 108, speedMBs: 59 },
      { region: '日本', rttMs: 215, speedMBs: 25 },
      { region: '台湾', rttMs: 142, speedMBs: 33 },
      { region: '美国', rttMs: 331, speedMBs: 37 }
    ]
  },
  lingmao: {
    sampleCount: 55,
    latencyNote: '香港 RTT 13–203ms；美国 161–674ms；日本 66–265ms；新加坡 50–164ms；台湾 128–181ms',
    speedNote: '香港01 为 0B，02–20 平均 17.91–33.22 MB/s；美国 16.40–23.59 MB/s；日本 19.31–24.26 MB/s；新加坡 1.74–71.36 MB/s；台湾 11.04–62.72 MB/s',
    regionBars: [
      { region: '香港', rttMs: 39, speedMBs: 27 },
      { region: '新加坡', rttMs: 73, speedMBs: 54 },
      { region: '日本', rttMs: 89, speedMBs: 22 },
      { region: '台湾', rttMs: 147, speedMBs: 45 },
      { region: '美国', rttMs: 230, speedMBs: 20 }
    ]
  },
  sujie: {
    sampleCount: 63,
    latencyNote: '香港 RTT 13–29ms；台湾 103–148ms；新加坡 48–77ms；日本 78–279ms；美国 165–175ms',
    speedNote: '香港20 为 0B，香港01–19 平均 41.24–68.80 MB/s；台湾 27.87–37.48 MB/s；新加坡 7.44–48.35 MB/s；日本 30.93–48.80 MB/s；美国 35.51–51.70 MB/s；英国01 0B',
    regionBars: [
      { region: '香港', rttMs: 22, speedMBs: 51 },
      { region: '新加坡', rttMs: 62, speedMBs: 40 },
      { region: '日本', rttMs: 118, speedMBs: 43 },
      { region: '台湾', rttMs: 136, speedMBs: 33 },
      { region: '美国', rttMs: 171, speedMBs: 44 }
    ]
  }
};

for (const t of testRecords) {
  const m = OBSERVED_METRICS[t.brandId];
  if (t.source === 'src-speedtest-2026-08-11' && m) {
    t.sampleCount = m.sampleCount;
    t.latencyNote = m.latencyNote;
    t.speedNote = m.speedNote;
    t.regionBars = m.regionBars;
  }
}

// Add 17th PNG: 微风-节点测速实测.png (2026-07-19 18:38:20 CST)
if (!testRecords.some((t) => t.testId === 'test-20260719-weifeng')) {
  testRecords.push({
    testId: 'test-20260719-weifeng',
    brandId: 'weifeng',
    brandName: '微风网络',
    testDate: '2026-07-19T18:38:20+08:00',
    timezone: 'Asia/Shanghai',
    testLocation: '珠海',
    isp: '珠海联通',
    baselineBandwidth: '9Gbps',
    clientVersion: '主端=4.3.3 (696) 喵速=4.7.0 ([A11-32])',
    protocol: 'VLESS',
    testTool: 'MiaoKo speed 32线程',
    sampleCount: 50,
    latencyNote: 'TLS RTT：香港 97–211ms；台湾 151–213ms；新加坡 78–96ms；日本 135–143ms；美国 243–250ms',
    speedNote: '香港平均 468.91–546.20 MB/s（FullCone）；台湾02 0.00B、其余 73.28–103.00 MB/s；新加坡 135.34–401.25 MB/s；日本05 8.00KB/s、其余 79.73–257.97 MB/s；美国 9.90–21.03 MB/s',
    regionBars: [
      { region: '香港', rttMs: 113, speedMBs: 526 },
      { region: '新加坡', rttMs: 86, speedMBs: 277 },
      { region: '日本', rttMs: 138, speedMBs: 147 },
      { region: '台湾', rttMs: 182, speedMBs: 72 },
      { region: '美国', rttMs: 247, speedMBs: 14 }
    ],
    peakPeriod: false,
    evidence: '/reports/speedtest-2026-08-11/微风-节点测速实测.png',
    source: 'src-speedtest-2026-08-11',
    dataStatus: 'measured',
    limitations: '图片底栏实际测试时间为 2026-07-19 18:38:20 CST（早于 08-11 批次）；含台湾02 0B 与日本05 8.00KB 异常记录。'
  });
}

// Add Wuyou 2026-07-18 21:40 / 21:47 JPG verified test & availability records
if (!testRecords.some((t) => t.testId === 'test-20260718-wuyou')) {
  testRecords.push({
    testId: 'test-20260718-wuyou',
    brandId: 'wuyou',
    brandName: '无忧链接',
    testDate: '2026-07-18T21:40:48+08:00',
    timezone: 'Asia/Shanghai',
    testLocation: '珠海',
    isp: '珠海联通',
    baselineBandwidth: '9Gbps',
    clientVersion: '主端=4.3.3 (696) 喵速=4.7.0 ([A11-32])',
    protocol: 'VLESS',
    testTool: 'MiaoKo speed 32线程',
    sampleCount: 50,
    latencyNote: 'TLS RTT：香港 100–130ms；新加坡 102–172ms；日本 134–155ms；台湾 143–269ms；美国 240–253ms',
    speedNote: '晚间 21:40 实测：香港平均 392.62–547.22 MB/s（多为 FullCone）；新加坡SIN-02 仅 17.59KB/s，其余 94.83–352.70 MB/s；日本 60.17–198.31 MB/s；台湾 65.74–94.72 MB/s；美国LAX 12.13–18.13 MB/s',
    regionBars: [
      { region: '香港', rttMs: 108, speedMBs: 521 },
      { region: '新加坡', rttMs: 125, speedMBs: 171 },
      { region: '日本', rttMs: 141, speedMBs: 112 },
      { region: '台湾', rttMs: 185, speedMBs: 78 },
      { region: '美国', rttMs: 246, speedMBs: 14 }
    ],
    peakPeriod: true,
    evidence: '/reports/speedtest-2026-08-11/无忧链接.jpg',
    source: 'src-speedtest-2026-08-11',
    dataStatus: 'measured',
    limitations: '2026-07-18 晚间 21:40 CST VLESS 测试快照，含新加坡SIN-02 17.59KB/s 异常记录；另无忧链接自 2026-10 起改为专属客户端。'
  });
}

// Add Guangsu regionBars for Changsha Telecom (62 nodes)
const gsCt = testRecords.find((t) => t.testId === 'test-20260819-guangsu-ct');
if (gsCt) {
  gsCt.regionBars = [
    { region: '香港专线', rttMs: 26, speedMBs: 40 },
    { region: '新加坡', rttMs: 62, speedMBs: 39 },
    { region: '日本', rttMs: 76, speedMBs: 43 },
    { region: '台湾', rttMs: 109, speedMBs: 34 },
    { region: '美国', rttMs: 213, speedMBs: 33 }
  ];
}

write('test-records.json', testRecords);

// Update image manifest for 微风 & 无忧链接
if (!imageManifest.some((i) => i.imageId === 'img-wf-20260719')) {
  imageManifest.push({
    imageId: 'img-wf-20260719',
    brandId: 'weifeng',
    brandName: '微风网络',
    testId: 'test-20260719-weifeng',
    routeId: 'route-weifeng',
    imageType: 'speedtest-screenshot',
    originalPath: '机场测速实测资料包_2026-08-11_发布整理版_V2.zip/微风-节点测速实测.png',
    publicPath: '/reports/speedtest-2026-08-11/微风-节点测速实测.png',
    source: 'src-speedtest-2026-08-11',
    testedAt: '2026-07-19T18:38:20+08:00',
    verifiedAt: '2026-11-28',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 (A11-32)',
    dateConfidence: 'visible-in-image',
    caption: '测试时间：2026-07-19 18:38:20（CST），珠海联通 9Gbps 32线程 VLESS 实测，含台湾02 0B 与日本05 8.00KB/s 记录。',
    alt: '微风网络 2026-07-19 节点测速截图，包含 VLESS 节点延迟与速度结果。',
    dataStatus: 'measured'
  });
}

for (const im of imageManifest) {
  if (im.imageId === 'img-wy-01') {
    im.testId = 'test-20260718-wuyou';
    im.testedAt = '2026-07-18T21:40:48+08:00';
    im.dataStatus = 'measured';
    im.caption = '测试时间：2026-07-18 21:40:48（CST），珠海联通 9Gbps 32线程 VLESS 测速截图（50节点，含SIN-02 17.59KB/s）。';
    im.alt = '无忧链接 2026-07-18 晚间节点测速截图';
  }
  if (im.imageId === 'img-wy-02') {
    im.testId = 'test-20260718-wuyou';
    im.testedAt = '2026-07-18T21:47:23+08:00';
    im.imageType = 'unlock-screenshot';
    im.dataStatus = 'measured';
    im.caption = '测试时间：2026-07-18 21:47:23（CST），珠海联通 9Gbps 御三家流媒体（YouTube/Netflix/Disney+）50节点实测矩阵（香港HKG-01 YouTube送中）。';
    im.alt = '无忧链接 2026-07-18 流媒体解锁截图';
  }
}
write('image-evidence-manifest.json', imageManifest);

// Add Wuyou availability record
if (!availability.some((a) => a.brandId === 'wuyou')) {
  availability.push({
    brandId: 'wuyou',
    source: 'src-speedtest-2026-08-11 (无忧链接2.jpg, VLESS 50节点)',
    testedAt: '2026-07-18 21:47:23 CST',
    dataStatus: 'measured',
    summary: {
      YouTube: '美国/新加坡/台湾/日本及多数香港节点按当地地区解锁；香港HKG-01 显示“送中(CN)”',
      Netflix: '50 节点按所属地区（US/SG/TW/JP/HK）显示解锁',
      DisneyPlus: '50 节点按所属地区（US/SG/TW/JP/HK）显示解锁',
      AI_Services: '该截图仅测试御三家流媒体，未包含 OpenAI / Claude / Gemini（Not Tested）'
    },
    conflictWithVendorClaim: '注：2026-07-18 截图测试时尚支持 VLESS 订阅测试，而 2026-10 起无忧链接资料注明已切换为官方专属客户端。'
  });
}
write('availability-records.json', availability);

console.log('Enriched test-records, image-evidence-manifest and availability-records from pixel-verified screenshots.');
