import React from "react";

export type Mouth = "tight" | "worry" | "open" | "shout" | "smile";
const INK = "#120a1c";

const Hat: React.FC = () => (
  <g>
    <path d="M150 335 C95 170 300 62 520 66 C745 62 935 160 880 335 Q520 235 150 335Z" fill="#4d57c9" />
    <path d="M560 66 C760 70 935 165 880 335 Q730 292 600 284 C650 210 640 120 560 66Z" fill="#2a2a86" />
    <path d="M150 335 C95 170 300 62 520 66 C745 62 935 160 880 335 Q520 235 150 335Z" fill="none" stroke={INK} strokeWidth="17" />
    <path d="M182 322 Q520 232 848 322 L828 432 Q515 350 206 432Z" fill="#ef4a3c" />
    <path d="M610 283 Q740 294 848 322 L828 432 Q735 400 625 388Z" fill="#8f1f63" />
    <path d="M182 322 Q520 232 848 322 L828 432 Q515 350 206 432Z" fill="none" stroke={INK} strokeWidth="14" />
    <path d="M512 250 L530 296 L578 298 L540 327 L554 374 L512 346 L472 374 L485 327 L447 298 L495 296Z" fill="#ffc94a" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
    <path d="M208 425 Q515 340 826 425 C800 520 660 540 512 536 C370 540 235 518 208 425Z" fill="#241d56" stroke={INK} strokeWidth="15" />
    <path d="M250 440 Q400 395 520 393" fill="none" stroke="#7d86ee" strokeWidth="12" strokeLinecap="round" />
  </g>
);

const mouths: Record<Mouth, React.ReactNode> = {
  tight: (
    <g fill="none" stroke={INK} strokeLinecap="round">
      <path d="M432 912 Q520 890 612 916" strokeWidth="15" />
      <path d="M478 952 Q520 962 560 950" strokeWidth="8" />
    </g>
  ),
  worry: (
    <g>
      <path d="M436 926 Q520 872 610 930 Q520 944 436 926Z" fill="#4a1138" stroke={INK} strokeWidth="13" strokeLinejoin="round" />
      <path d="M462 912 Q520 885 584 914 L578 924 Q520 902 466 922Z" fill="#fff2dd" />
    </g>
  ),
  open: (
    <g>
      <path d="M440 895 Q520 862 604 895 Q610 975 522 984 Q434 975 440 895Z" fill="#4a1138" stroke={INK} strokeWidth="14" strokeLinejoin="round" />
      <path d="M456 896 Q520 874 590 896 L586 914 Q520 898 460 914Z" fill="#fff2dd" />
      <path d="M470 962 Q520 930 574 962 Q520 992 470 962Z" fill="#ef6a5c" />
    </g>
  ),
  shout: (
    <g>
      <path d="M420 880 Q520 836 624 880 Q650 1005 522 1024 Q396 1005 420 880Z" fill="#4a1138" stroke={INK} strokeWidth="15" strokeLinejoin="round" />
      <path d="M440 884 Q520 852 606 884 L600 910 Q520 888 446 910Z" fill="#fff2dd" />
      <path d="M452 988 Q520 936 594 988 Q520 1024 452 988Z" fill="#ef6a5c" />
    </g>
  ),
  smile: (
    <g fill="none" stroke={INK} strokeLinecap="round">
      <path d="M430 900 Q520 958 618 890" strokeWidth="15" />
      <path d="M612 874 Q630 888 626 908" strokeWidth="9" />
    </g>
  ),
};

export const Handset: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M880 870 L1010 800 C1130 960 1240 1200 1300 1600 L900 1600 C930 1300 900 1050 880 870Z" fill="#34329a" stroke={INK} strokeWidth="17" />
    <path d="M862 880 L1008 780 L1050 850 L890 950Z" fill="#ffc94a" stroke={INK} strokeWidth="14" />
    <path d="M735 540 C790 500 870 520 882 580 C930 700 920 850 838 990 C850 1050 770 1090 715 1040 C680 1000 700 950 745 940 C800 840 806 740 780 660 C720 650 700 580 735 540Z" fill="#ef4a3c" stroke={INK} strokeWidth="17" />
    <path d="M850 545 C930 690 915 850 830 985 C845 1040 800 1068 760 1060 C800 1040 800 990 790 965 C880 830 880 690 818 600Z" fill="#8f1f63" />
    <path d="M760 690 C850 660 960 690 975 760 C985 850 930 905 850 905 C790 900 756 880 760 840Z" fill="#ffab78" stroke={INK} strokeWidth="16" />
    <path d="M900 690 C965 705 978 760 972 800 C960 870 920 900 850 905 C920 850 930 770 900 690Z" fill="#8b3f8c" />
    {[738, 790, 842].map((y) => (
      <path key={y} d={`M758 ${y} C790 ${y - 14} 840 ${y - 10} 872 ${y + 4}`} fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
    ))}
  </g>
);

export const OfficerFront: React.FC<{
  mouth: Mouth;
  look?: [number, number];
  lid?: number; // 0 wide open .. 1 closed
  brow?: number; // + worried, - angry
  sweat?: number; // 0..1 travel of the drop
  phone?: boolean;
  tilt?: number;
  dots?: boolean;
  pupil?: number;
}> = ({ mouth, look = [0, 0], lid = 0.1, brow = 0, sweat = 0, phone, tilt = 0, dots, pupil = 25 }) => {
  const eye = (cx: number, side: -1 | 1) => (
    <g>
      <clipPath id={`eye${side}`}>
        <ellipse cx={cx} cy={622} rx={82} ry={70} />
      </clipPath>
      <ellipse cx={cx} cy={622} rx={82} ry={70} fill={side < 0 ? "#fff6e6" : "#cdbdf5"} />
      <g clipPath={`url(#eye${side})`}>
        <circle cx={cx + look[0]} cy={624 + look[1]} r={pupil * 1.75} fill="#3f63e0" stroke={INK} strokeWidth="8" />
        <circle cx={cx + look[0]} cy={624 + look[1]} r={pupil} fill={INK} />
        {dots ? (
          [[0, 1], [-9, -5], [10, -6], [-12, -15], [12, -16]].map(([x, y], i) => (
            <circle key={i} cx={cx + look[0] + x * 0.9} cy={626 + look[1] + y * 0.7 + 3} r="2.6" fill="#ff4a36" />
          ))
        ) : (
          <circle cx={cx + look[0] - 12} cy={612 + look[1]} r="9" fill="#fff" />
        )}
        <rect x={cx - 100} y={535} width="200" height={18 + lid * 140} fill={side < 0 ? "#e98a63" : "#7a3482"} />
        <path d={`M${cx - 100} ${553 + lid * 140} h200`} stroke={INK} strokeWidth="12" />
      </g>
      <ellipse cx={cx} cy={622} rx={82} ry={70} fill="none" stroke={INK} strokeWidth="14" />
      <path d={`M${cx - 62} 712 Q${cx} 738 ${cx + 58} 708`} fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      {/* coat */}
      <path d="M-260 1600 C-240 1240 60 1120 330 1050 L715 1050 C980 1120 1270 1240 1290 1600Z" fill="#5a63d6" />
      <path d="M560 1050 L715 1050 C980 1120 1270 1240 1290 1600 L600 1600Z" fill="#2a2a86" />
      <path d="M-260 1600 C-240 1240 60 1120 330 1050 L715 1050 C980 1120 1270 1240 1290 1600Z" fill="none" stroke={INK} strokeWidth="18" />
      <path d="M-120 1290 L190 1112 L262 1170 L-30 1372Z" fill="#ffc94a" stroke={INK} strokeWidth="14" />
      <path d="M-64 1305 L215 1145" stroke="#ef4a3c" strokeWidth="18" />
      <path d="M1150 1290 L846 1112 L774 1170 L1066 1372Z" fill="#b0567f" stroke={INK} strokeWidth="14" />
      <path d="M400 1120 L522 1250 L640 1120 L600 1600 L440 1600Z" fill="#fff2dd" stroke={INK} strokeWidth="12" />
      <path d="M486 1240 L560 1240 L584 1600 L462 1600Z" fill="#241d56" stroke={INK} strokeWidth="11" />
      <path d="M330 1040 L250 1150 L440 1330 L520 1235Z" fill="#6f78ea" stroke={INK} strokeWidth="14" strokeLinejoin="round" />
      <path d="M715 1040 L790 1150 L610 1330 L520 1235Z" fill="#34329a" stroke={INK} strokeWidth="14" strokeLinejoin="round" />
      <g transform={`rotate(${tilt} 515 1050)`}>
        {/* neck, ears, head */}
        <path d="M400 940 L385 1110 Q520 1220 655 1110 L640 940Z" fill="#8b3f8c" stroke={INK} strokeWidth="14" />
        <ellipse cx="252" cy="668" rx="46" ry="78" fill="#ffab78" stroke={INK} strokeWidth="14" />
        <path d="M238 632 Q272 660 250 712" fill="none" stroke={INK} strokeWidth="8" />
        <ellipse cx="778" cy="668" rx="44" ry="76" fill="#8b3f8c" stroke={INK} strokeWidth="14" />
        <path d="M262 440 C248 600 256 770 322 890 C380 1000 450 1052 518 1052 C592 1052 660 998 712 890 C770 764 776 600 762 440Z" fill="#ffab78" />
        <path d="M560 440 L762 440 C776 600 770 764 712 890 C660 998 592 1052 518 1052 C600 1000 640 900 622 820 C612 770 590 760 575 700 C560 620 570 520 560 440Z" fill="#8b3f8c" />
        <path d="M262 440 C248 600 256 770 322 890 C380 1000 450 1052 518 1052 C592 1052 660 998 712 890 C770 764 776 600 762 440Z" fill="none" stroke={INK} strokeWidth="17" />
        <path d="M268 500 L300 500 L296 610 L266 620Z M762 500 L730 500 L736 610 L764 620Z" fill="#2b1840" />
        {eye(398, -1)}
        {eye(636, 1)}
        {/* nose */}
        <path d="M498 600 C486 690 420 762 446 812 C470 846 566 846 590 812 C604 780 556 700 546 600Z" fill="#ffab78" />
        <path d="M528 600 L546 600 C556 700 604 780 590 812 C575 838 530 842 500 838 C556 800 540 700 528 600Z" fill="#8b3f8c" />
        <path d="M496 606 C486 690 420 762 446 812 C470 846 566 846 590 812 C604 780 570 730 556 680" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M476 822 q16 -14 30 0 M534 822 q16 -14 30 0" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        {/* brows */}
        <path d={`M300 ${552 + brow * 26} Q390 ${500 - brow * 6} 486 ${548 - brow * 34} L480 ${574 - brow * 34} Q390 ${536 - brow * 6} 306 ${578 + brow * 26}Z`} fill="#2b1840" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
        <path d={`M734 ${552 + brow * 26} Q646 ${500 - brow * 6} 552 ${548 - brow * 34} L558 ${574 - brow * 34} Q646 ${536 - brow * 6} 728 ${578 + brow * 26}Z`} fill="#2b1840" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
        {/* cheeks and scratches */}
        <path d="M330 760 Q352 830 392 868 M700 760 Q684 824 652 862" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M300 720 l22 26 M292 752 l20 24 M352 930 l18 20 M384 962 l18 18 M640 960 l-14 20" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        {mouths[mouth]}
        {sweat > 0 ? (
          <g transform={`translate(${312 - sweat * 6} ${560 + sweat * 330})`}>
            <path d="M0 -34 C16 -8 24 6 20 22 C14 42 -14 42 -20 22 C-24 6 -14 -10 0 -34Z" fill="#bfe6ff" stroke={INK} strokeWidth="9" />
            <path d="M-8 14 q2 12 10 14" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
          </g>
        ) : null}
        <Hat />
        {phone ? <Handset /> : null}
      </g>
    </g>
  );
};

export const OfficerBack: React.FC = () => (
  <g>
    <path d="M-160 1500 C-140 1010 120 900 330 850 L700 850 C920 900 1180 1010 1200 1500Z" fill="#34329a" />
    <path d="M-160 1500 C-140 1010 120 900 330 850 C200 960 60 1010 20 1500Z" fill="#ff8f5e" />
    <path d="M-160 1500 C-140 1010 120 900 330 850 L700 850 C920 900 1180 1010 1200 1500Z" fill="none" stroke={INK} strokeWidth="18" />
    <path d="M-20 1050 L220 910 L300 960 L70 1120Z" fill="#ffc94a" stroke={INK} strokeWidth="14" />
    <path d="M1050 1050 L815 910 L735 960 L965 1120Z" fill="#b0567f" stroke={INK} strokeWidth="14" />
    <path d="M515 900 V1500" stroke={INK} strokeWidth="9" />
    <path d="M340 640 L330 900 Q515 960 700 900 L690 640Z" fill="#8b3f8c" stroke={INK} strokeWidth="15" />
    <path d="M325 845 Q515 925 705 845 L715 905 Q515 990 315 905Z" fill="#5a63d6" stroke={INK} strokeWidth="13" />
    <ellipse cx="262" cy="560" rx="42" ry="72" fill="#ff8f5e" stroke={INK} strokeWidth="14" />
    <ellipse cx="768" cy="560" rx="42" ry="72" fill="#8b3f8c" stroke={INK} strokeWidth="14" />
    <path d="M272 400 C262 560 300 730 515 750 C730 730 768 560 758 400Z" fill="#2b1840" stroke={INK} strokeWidth="15" />
    <path d="M182 322 Q515 392 848 322 L826 442 Q515 520 206 442Z" fill="#ef4a3c" stroke={INK} strokeWidth="14" />
    <path d="M150 335 C95 170 300 62 520 66 C745 62 935 160 880 335 Q520 432 150 335Z" fill="#34329a" stroke={INK} strokeWidth="17" />
    <path d="M160 325 C112 190 270 90 440 76 C310 140 250 230 262 352 Q200 345 160 325Z" fill="#ff8f5e" />
  </g>
);
