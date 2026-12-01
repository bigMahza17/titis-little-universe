/* LITTLE UNIVERSE — ORIGINAL CHARACTER ART SYSTEM */

const NV = "#172F50";
const OC = "#477FB8";
const SKY = "#A9D2F5";
const CLD = "#DCEEFF";
const SKN = "#C58B66";
const INK = "#14243D";
const WHITE = "#FFFFFF";

const st = `stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;

const svgw = (vb, inner) =>
    `<svg viewBox="${vb}" aria-hidden="true" focusable="false">${inner}</svg>`;

const sp = (x, y, r = 5, f = WHITE) => {
    const k = [
        [.35,.65],[.65,.35],[-.65,.35],[-.35,.65],
        [-.35,-.65],[-.65,-.35],[.65,-.35]
    ].map(([a,b]) => `${+(a*r).toFixed(1)} ${+(b*r).toFixed(1)}`).join(" ");
    return `<path d="M${x} ${y-r}l${k}z" fill="${f}"/>`;
};


const cloud = (x,y,f=WHITE) =>
    `<path transform="translate(${x} ${y})" d="M0 16a8 8 0 0 1 2-15a11 11 0 0 1 21-2a8 8 0 0 1 8 17z" fill="${f}" ${st}/>`;

/* MAIN CHARACTER */

function gG(o = {}) {
    const hair = o.hair === "pony"
        ? `
            <path d="M82 39Q112 42 104 83Q101 101 86 105Q96 76 77 58Z"
                fill="#14243D" ${st}/>
            <path d="M37 35Q25 17 45 12Q58 1 76 13Q99 18 87 47L79 58Q68 37 53 37Z"
                fill="#14243D" ${st}/>
            <path d="M41 21Q55 8 72 18" fill="none" stroke="#314A70" stroke-width="3" stroke-linecap="round"/>
        `
        : `
            <path d="M30 42Q15 14 42 10Q58 -2 78 11Q103 14 91 46L87 68Q79 41 60 40Q41 40 33 67Z"
                fill="#14243D" ${st}/>
            <circle cx="31" cy="23" r="12" fill="#14243D" ${st}/>
            <circle cx="87" cy="23" r="12" fill="#14243D" ${st}/>
            <path d="M37 22Q51 8 73 18" fill="none" stroke="#314A70" stroke-width="3" stroke-linecap="round"/>
        `;

    const jacket = o.jacket || "#5B91D0";

    return `
        <!-- hair behind character -->
        ${hair}

        <!-- body -->
        <path d="M18 137Q20 101 43 96L60 105L78 96Q101 102 104 137Z"
            fill="${jacket}" ${st}/>

        <path d="M44 97L60 116L76 97"
            fill="#F7FAFF" ${st}/>

        <path d="M53 105L60 117L67 105"
            fill="#E5B9A0"/>

        <path d="M25 119Q35 110 42 116M95 119Q85 110 78 116"
            fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>

        <!-- neck -->
        <rect x="51" y="81" width="18" height="21" rx="7"
            fill="${SKN}" ${st}/>

        <!-- face -->
        <ellipse cx="60" cy="59" rx="29" ry="32"
            fill="${SKN}" ${st}/>

        <!-- face highlights -->
        <path d="M38 63Q39 79 50 85"
            fill="none" stroke="#E6AF91" stroke-width="3" stroke-linecap="round"/>

        <!-- fringe -->
        <path d="M31 53Q29 25 48 20Q65 12 83 27Q94 37 88 55Q78 43 66 41Q49 37 31 53Z"
            fill="#14243D" ${st}/>

        <!-- eyebrows -->
        <path d="M42 49Q49 44 55 49M66 49Q73 44 80 49"
            fill="none" stroke="#14243D" stroke-width="3.5" stroke-linecap="round"/>

        <!-- eyes -->
        <ellipse cx="49" cy="61" rx="6" ry="8" fill="#FFFFFF"/>
        <ellipse cx="72" cy="61" rx="6" ry="8" fill="#FFFFFF"/>

        <ellipse cx="50" cy="62" rx="3.6" ry="5" fill="#477FB8"/>
        <ellipse cx="73" cy="62" rx="3.6" ry="5" fill="#477FB8"/>

        <circle cx="51.5" cy="60" r="1.5" fill="#FFFFFF"/>
        <circle cx="74.5" cy="60" r="1.5" fill="#FFFFFF"/>

        <!-- nose and smile -->
        <path d="M59 65Q56 72 61 72"
            fill="none" stroke="#A86D57" stroke-width="2" stroke-linecap="round"/>

        <path d="M51 78Q60 87 70 77"
            fill="none" stroke="#14243D" stroke-width="2.8" stroke-linecap="round"/>

        <!-- cheeks -->
        <ellipse cx="39" cy="72" rx="5" ry="2.5" fill="#D98E83" opacity=".55"/>
        <ellipse cx="81" cy="72" rx="5" ry="2.5" fill="#D98E83" opacity=".55"/>

        <!-- clothing detail -->
        <path d="M83 105L91 117L83 123"
            fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>

        ${o.front || ""}
    `;
}

/* HEADPHONES */

const hp = `
    <path d="M29 60Q27 13 60 13Q93 13 91 60"
        fill="none" stroke="#253C67" stroke-width="8" stroke-linecap="round"/>
    <rect x="22" y="48" width="15" height="29" rx="7"
        fill="#253C67" ${st}/>
    <rect x="83" y="48" width="15" height="29" rx="7"
        fill="#253C67" ${st}/>
    <rect x="25" y="53" width="9" height="18" rx="4"
        fill="#A9D2F5"/>
    <rect x="86" y="53" width="9" height="18" rx="4"
        fill="#A9D2F5"/>
`;

/* LAPTOP */

const lap = `
    <path d="M26 126H94L101 132H19Z"
        fill="#E8F2FF" ${st}/>
    <rect x="34" y="99" width="53" height="30" rx="4"
        fill="#253C67" ${st}/>
    <rect x="39" y="104" width="43" height="20" rx="2"
        fill="#8FC4F0"/>
    ${sp(60,114,4,WHITE)}
`;

/* HOME */

const scHome = () => svgw("0 0 200 150", `
    ${sp(18,37,6,SKY)}
    ${sp(185,22,5,CLD)}
    ${cloud(4,112,CLD)}

    <circle cx="163" cy="106" r="19" fill="#A9D2F5"/>
    <ellipse cx="163" cy="106" rx="33" ry="8"
        fill="none" stroke="#477FB8" stroke-width="2"
        transform="rotate(-22 163 106)"/>

    <g transform="translate(75 8)">
        ${gG({hair:"buns"})}
    </g>

    <path d="M56 34L67 51L78 32Z"
        fill="#FFFFFF" ${st}/>

    <rect x="5" y="8" width="78" height="30" rx="12"
        fill="#FFFFFF" ${st}/>

    <text x="44" y="28" text-anchor="middle"
        font-size="12" font-weight="800"
        fill="#172F50" font-family="Arial,sans-serif">
        Hey Titi!
    </text>
`);

/* STUDY */

const scStudy = () => svgw("0 0 200 150", `
    ${sp(18,25,5,SKY)}

    <g transform="translate(65 8)">
        ${gG({hair:"pony",front:lap,jacket:"#4D83C6"})}
    </g>

    <rect x="5" y="130" width="55" height="13" rx="3"
        fill="#253C67" ${st}/>
    <rect x="10" y="116" width="47" height="13" rx="3"
        fill="#477FB8" ${st}/>
    <rect x="3" y="102" width="49" height="13" rx="3"
        fill="#A9D2F5" ${st}/>

    <path d="M14 108H34M18 122H39"
        stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>

    <g transform="rotate(28 180 80)">
        <rect x="176" y="39" width="9" height="53" rx="3"
            fill="#477FB8" ${st}/>
        <path d="M176 92L180.5 105L185 92Z"
            fill="#FFFFFF" ${st}/>
    </g>

    ${sp(179,24,5,SKY)}
`);

/* CURIOSITY / SPACE */

const scSpace = () => svgw("0 0 200 150", `
    ${sp(15,22,5,SKY)}
    ${sp(103,17,4,CLD)}
    ${sp(190,112,5,SKY)}

    <g transform="translate(5 8)">
        <path d="M26 68Q60 44 94 68L100 119H20Z"
            fill="#A9D2F5" ${st}/>

        <path d="M25 128Q27 96 60 96Q93 96 95 128Z"
            fill="#FFFFFF" ${st}/>

        <rect x="51" y="109" width="19" height="12" rx="3"
            fill="#477FB8" ${st}/>

        <path d="M60 23V12" ${st}/>
        <circle cx="60" cy="9" r="5" fill="#477FB8" ${st}/>

        <circle cx="60" cy="59" r="37"
            fill="#FFFFFF" ${st}/>

        <rect x="31" y="40" width="58" height="38" rx="18"
            fill="#172F50" ${st}/>

        <ellipse cx="49" cy="57" rx="4" ry="5" fill="#FFFFFF"/>
        <ellipse cx="71" cy="57" rx="4" ry="5" fill="#FFFFFF"/>

        <path d="M53 67Q60 72 67 67"
            fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>

        ${sp(77,45,4)}
    </g>

    <circle cx="151" cy="76" r="24" fill="#A9D2F5" ${st}/>
    <path d="M131 66Q151 75 171 66M129 84Q151 92 173 84"
        fill="none" stroke="#FFFFFF" stroke-width="2.5"/>

    <ellipse cx="151" cy="76" rx="43" ry="10"
        transform="rotate(-18 151 76)"
        fill="none" ${st}/>

    <circle cx="185" cy="29" r="9" fill="#DCEEFF" ${st}/>
`);

/* SOUND ROOM */

const scSound = () => svgw("0 0 200 150", `
    <path d="M10 53Q1 75 10 96M23 45Q10 75 23 105"
        fill="none" stroke="#A9D2F5" stroke-width="4" stroke-linecap="round"/>

    <g transform="translate(35 8)">
        ${gG({hair:"pony",front:hp,jacket:"#E5F1FF"})}
    </g>

    <path d="M171 25V59"
        stroke="#172F50" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="166" cy="60" rx="7" ry="5" fill="#172F50"/>
    <path d="M171 25Q185 28 183 43"
        fill="none" stroke="#172F50" stroke-width="3"/>

    <path d="M188 77V102"
        stroke="#477FB8" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="182" cy="103" rx="6" ry="4" fill="#477FB8"/>

    ${sp(177,12,5,SKY)}
`);

/* SNACK BREAK */

const scSnack = () => svgw("0 0 200 150", `
    ${sp(100,20,5,SKY)}
    ${sp(14,30,4,CLD)}

    <ellipse cx="54" cy="133" rx="49" ry="10"
        fill="#FFFFFF" ${st}/>

    <circle cx="54" cy="102" r="24"
        fill="#E8C9A0" ${st}/>

    <g fill="#513D32">
        <circle cx="45" cy="95" r="3"/>
        <circle cx="61" cy="94" r="3"/>
        <circle cx="53" cy="106" r="3"/>
        <circle cx="66" cy="109" r="3"/>
        <circle cx="41" cy="112" r="2.5"/>
    </g>

    <path d="M112 69L119 131H151L158 69Z"
        fill="#FFFFFF" ${st}/>

    <path d="M122 72L126 129M135 72V129M148 72L144 129"
        stroke="#477FB8" stroke-width="5" fill="none"/>

    <g fill="#FFFFFF" ${st}>
        <circle cx="118" cy="65" r="9"/>
        <circle cx="135" cy="59" r="10"/>
        <circle cx="152" cy="65" r="9"/>
    </g>

    <path d="M170 85L174 130H190L194 85Z"
        fill="#DCEEFF" ${st}/>

    <path d="M172 103H192"
        stroke="#A9D2F5" stroke-width="10"/>

    <path d="M186 84L193 57"
        stroke="#477FB8" stroke-width="3" stroke-linecap="round"/>
`);

/* A LITTLE NOTE */

const scNote = () => svgw("0 0 200 150", `
    ${sp(16,28,5,SKY)}
    ${sp(184,106,4,SKY)}

    <rect x="48" y="18" width="94" height="80" rx="5"
        fill="#FFFFFF" ${st}/>

    <path d="M63 39H124M63 53H112M63 67H120"
        stroke="#A9D2F5" stroke-width="3" stroke-linecap="round"/>

    <path d="M26 58H166V131Q166 138 159 138H33Q26 138 26 131Z"
        fill="#DCEEFF" ${st}/>

    <path d="M26 60L96 103L166 60"
        fill="none" ${st}/>

    <circle cx="96" cy="101" r="11"
        fill="#477FB8" ${st}/>

    ${sp(96,101,5.5)}

    <g transform="rotate(32 174 40)">
        <rect x="169" y="6" width="10" height="50" rx="3"
            fill="#172F50" ${st}/>
        <path d="M169 56L174 69L179 56Z"
            fill="#FFFFFF" ${st}/>
    </g>
`);

/* TITI AI MASCOT */

const mascot = s => `
    <svg width="${s}" height="${s}" viewBox="0 0 64 64"
        aria-hidden="true" focusable="false">

        <path d="M32 14V8" ${st}/>
        ${sp(32,5,5,"#A9D2F5")}

        <rect x="8" y="14" width="48" height="43" rx="15"
            fill="#8DBBEA" ${st}/>

        <circle cx="8" cy="36" r="5" fill="#477FB8" ${st}/>
        <circle cx="56" cy="36" r="5" fill="#477FB8" ${st}/>

        <rect x="14" y="22" width="36" height="27" rx="10"
            fill="#172F50"/>

        <ellipse cx="24.5" cy="34" rx="4" ry="5" fill="#FFFFFF"/>
        <ellipse cx="39.5" cy="34" rx="4" ry="5" fill="#FFFFFF"/>

        <circle cx="25.5" cy="34" r="1.8" fill="#477FB8"/>
        <circle cx="40.5" cy="34" r="1.8" fill="#477FB8"/>

        <path d="M26 42Q32 47 38 42"
            fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>

        <path d="M18 19L22 16M46 19L42 16"
            stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
    </svg>
`;

/* ENVELOPE */

const envel = s => `
    <svg width="${s}" height="${s*.75}" viewBox="0 0 64 48"
        aria-hidden="true" focusable="false">

        <rect x="4" y="6" width="56" height="38" rx="5"
            fill="#DCEEFF" ${st}/>

        <path d="M5 9L32 29L59 9"
            fill="none" ${st}/>

        <circle cx="32" cy="30" r="6"
            fill="#477FB8" ${st}/>

        ${sp(32,30,3.2)}
    </svg>
`;
