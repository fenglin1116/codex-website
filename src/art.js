(function () {
  const scenes = {
    ice: `
      <rect width="800" height="520" fill="#bcdde1"/>
      <circle cx="626" cy="112" r="54" fill="#f7e8b5"/>
      <path d="M0 314 136 184l68 75 101-137 170 192Z" fill="#82aeb4"/>
      <path d="m234 190 71 124H212Z" fill="#e9f2ee" opacity=".82"/>
      <path d="M354 314 547 128l83 97 67-61 103 117v239H0Z" fill="#d8ebe9"/>
      <path d="m500 198 47 82h-94Z" fill="#f8fbf6"/>
      <path d="M78 353c31-73 89-73 120 0 23-55 90-63 121 0v83H78Z" fill="#447b80"/>
      <path d="M113 352c0-47 58-62 58-101 0 44 51 57 51 101Z" fill="#6ca3a3"/>
      <path d="M236 365c0-38 42-50 42-86 0 36 46 46 46 86Z" fill="#6ca3a3"/>
      <path d="M67 385h260v19H67Z" fill="#1b555d"/>
      <path d="M0 391c151-33 246 22 391 2 131-18 257-37 409 4v123H0Z" fill="#f7fbf6"/>
      <path d="M0 439c137-23 247 8 377-5 156-16 262-14 423 10v76H0Z" fill="#e8f2ef"/>
      <path d="m534 404 28-8 23 36-44 4Z" fill="#e2664d"/>
      <circle cx="547" cy="396" r="10" fill="#173f42"/>
      <path d="m552 408 1 36m-1-23-17 10m18-9 20 7" stroke="#173f42" stroke-width="5" stroke-linecap="round"/>
    `,
    dali: `
      <rect width="800" height="520" fill="#e5e6cc"/>
      <circle cx="631" cy="102" r="45" fill="#f3c58f"/>
      <path d="M0 280 141 116l85 120 105-170 132 188 108-135 153 184 76-70 120 115v172H0Z" fill="#799c8b"/>
      <path d="m225 236 106-170 122 174-72-61-49 38-52-27Z" fill="#f5f2de" opacity=".68"/>
      <path d="M0 326c127-27 233-17 365 8 161 30 284 17 435-20v206H0Z" fill="#76aaa3"/>
      <path d="M0 430c155-42 285-4 420 14 133 18 232-18 380-35v111H0Z" fill="#447f78"/>
      <path d="M80 358 202 323l108 35v88H80Z" fill="#f1e7cb"/>
      <path d="m63 360 139-55 127 55Z" fill="#a94e3c"/>
      <path d="m69 411 136 1v48H69Z" fill="#fff8e8"/>
      <path d="M120 413v31m67-31v31" stroke="#496d67" stroke-width="13"/>
      <path d="M329 409 461 365l116 44Z" fill="#bd6046"/>
      <path d="M347 408h209v66H347Z" fill="#efe3c4"/>
      <path d="M440 462c4-37 41-37 45 0" fill="#486f68"/>
      <path d="M631 370q43-45 84 0" fill="none" stroke="#e7c48b" stroke-width="7"/>
      <path d="M692 365v-32m-19 23-22-17m-6 26-22-15" stroke="#3d6c5e" stroke-width="6" stroke-linecap="round"/>
    `,
    quanzhou: `
      <rect width="800" height="520" fill="#f1dcbd"/>
      <circle cx="133" cy="108" r="62" fill="#ef9b6d"/>
      <path d="M0 324c129-36 234-18 356 8 167 37 297 17 444-25v213H0Z" fill="#80aaa3"/>
      <path d="M422 343c74-18 148-8 209 8 60 16 112 8 169-5v75H422Z" fill="#447b78"/>
      <path d="M290 128h118v198H290Z" fill="#b65740"/>
      <path d="m276 143 73-48 73 48Zm20 66 53-35 53 35Zm0 66 53-35 53 35Z" fill="#793f34"/>
      <path d="m306 143 43-48 43 48Zm10 66 33-35 33 35Zm0 66 33-35 33 35Z" fill="#e9bd73"/>
      <path d="M273 326h153v20H273Z" fill="#713c32"/>
      <path d="M83 326 200 268l118 58Zm-30 18h300v89H53Z" fill="#d8bd8e"/>
      <path d="m83 326 117-58 118 58" fill="#a64e3d"/>
      <path d="M112 354h62v79h-62Zm100 0h55v79h-55Z" fill="#5e6d5e"/>
      <path d="m517 372 131-48 115 48Z" fill="#a64e3d"/>
      <path d="M541 372h190v77H541Z" fill="#efe1bd"/>
      <path d="M584 392h48v57h-48Zm76 0h36v57h-36Z" fill="#506f67"/>
      <path d="M603 341v-58m0 9q-31-12-33-34 36 0 33 34Zm0 2q30-12 33-34-34 0-33 34Z" fill="#315c4f"/>
      <path d="m152 246 75-30 73 30Z" fill="#8f9f82"/>
      <path d="M176 246h105v48H176Z" fill="#e8d5ad"/>
      <path d="M207 265h39v29h-39Z" fill="#5f7c6b"/>
    `,
    altay: `
      <rect width="800" height="520" fill="#dfd5bc"/>
      <circle cx="633" cy="114" r="63" fill="#f4b574"/>
      <path d="M0 334 163 180l74 85 141-176 135 174 144-138 143 145v250H0Z" fill="#6e8580"/>
      <path d="m235 268 143-179 129 167-81-57-55 34-63-37Z" fill="#f1eee2"/>
      <path d="M0 374c127-65 225-46 349 7 143 61 253 19 451-36v175H0Z" fill="#2d6257"/>
      <path d="M0 417c107-47 232-30 342 11 144 55 310 28 458-19v111H0Z" fill="#477b63"/>
      <path d="M420 520c-19-59-8-93 46-118 59-27 93-46 92-92 0-39-36-57-95-78h125c62 29 82 69 64 119-17 46-65 62-112 93-32 20-32 49-20 76Z" fill="#e7d8b9"/>
      <path d="M497 520c-6-30 12-52 47-72 62-35 80-63 54-109l32-7c42 62 17 104-62 151-22 13-29 26-25 37Z" fill="#8e9d78"/>
      <g fill="#173f39">
        <path d="m77 346 35 104H43Z"/><path d="m114 331 43 119h-80Z"/><path d="m158 351 33 99h-65Z"/><path d="m695 315 38 119h-75Z"/><path d="m739 340 33 94h-66Z"/>
      </g>
      <path d="M178 146 230 79l52 67Z" fill="#f1eee2" opacity=".42"/>
    `,
    hangzhou: `
      <rect width="800" height="520" fill="#d8e4d9"/>
      <circle cx="603" cy="110" r="54" fill="#f4dcc0"/>
      <path d="M0 312 163 181l97 86 118-117 118 112 115-102 189 158v138H0Z" fill="#a6b9a2"/>
      <path d="M0 356c132-51 238-33 370 8 139 43 263 28 430-26v184H0Z" fill="#7da59b"/>
      <path d="M0 415c145-40 240-13 366 12 151 30 299 15 434-26v121H0Z" fill="#507f79"/>
      <path d="M160 409c64-31 139-32 210 0l-29 8c-51-17-100-17-151 0Z" fill="#d5c79d"/>
      <path d="M242 411h55v33h-55Z" fill="#d5c79d"/>
      <path d="M212 356h112v-27h-44l-12-28-12 28h-44Z" fill="#9a604b"/>
      <path d="M226 356h84v47h-84Z" fill="#dfb98c"/>
      <path d="M328 332h55v-24h-28l-8-28-8 28h-11Z" fill="#9a604b"/>
      <path d="M339 332h33v39h-33Z" fill="#dfb98c"/>
      <path d="M242 211c-25-19-45-19-64-10 6-24 27-36 64-33 37-3 58 9 64 33-19-9-39-9-64 10Z" fill="#496e61"/>
      <path d="M243 182h-3v95h8Z" fill="#3b5d55"/>
      <path d="M627 397c-2-47-16-78-48-99 38 13 56 41 62 83 7-49 28-81 65-94-25 25-40 58-49 110Z" fill="#315d4e"/>
      <path d="M569 392c-6-42-24-68-56-84 15 25 25 54 34 84Z" fill="#315d4e"/>
    `,
    chengdu: `
      <rect width="800" height="520" fill="#d6e2c6"/>
      <circle cx="644" cy="104" r="55" fill="#f1d6a0"/>
      <path d="M0 337c112-100 210-93 319 0 112-123 239-127 351 0 58-53 92-62 130-42v225H0Z" fill="#86a66e"/>
      <path d="M0 400c137-72 249-31 348 7 119 46 225 17 452-17v130H0Z" fill="#557b53"/>
      <path d="m40 238 115-70 120 70Z" fill="#315e4d"/>
      <path d="M62 236h185v139H62Z" fill="#d9b680"/>
      <path d="M88 259h79v65H88Zm99 0h42v115h-42Z" fill="#6b795c"/>
      <path d="M89 426c0-92 38-161 105-161 75 0 113 69 113 161Z" fill="#f4f1e6"/>
      <circle cx="144" cy="285" r="26" fill="#f4f1e6"/>
      <circle cx="244" cy="289" r="25" fill="#f4f1e6"/>
      <ellipse cx="160" cy="302" rx="14" ry="19" fill="#203e37" transform="rotate(-18 160 302)"/>
      <ellipse cx="228" cy="304" rx="14" ry="19" fill="#203e37" transform="rotate(18 228 304)"/>
      <ellipse cx="194" cy="326" rx="12" ry="8" fill="#203e37"/>
      <path d="M173 354q21 15 42 0" fill="none" stroke="#203e37" stroke-width="5" stroke-linecap="round"/>
      <path d="M167 438c-8-49-36-73-67-77 41-1 66 23 80 67 17-41 46-61 85-57-33 10-53 33-64 67Z" fill="#203e37"/>
      <g stroke="#315e4d" stroke-width="10" stroke-linecap="round"><path d="M609 453V184"/><path d="m610 233 58-28m-58 62-66-31m66 75 72-34m-72 70-58-29"/></g>
      <g fill="#315e4d"><path d="m610 202-67-13 66 47Zm0 5 54-22-53 54Zm0 63-79-18 80 55Zm1 3 75-24-73 58Z"/></g>
    `,
    gannan: `
      <rect width="800" height="520" fill="#bdd8d5"/>
      <path d="M0 305c115-73 216-73 343 0 114-86 238-79 359 0 41-28 70-35 98-26v241H0Z" fill="#7ea486"/>
      <g fill="#f6f1db" opacity=".8"><ellipse cx="169" cy="106" rx="78" ry="26"/><ellipse cx="231" cy="108" rx="69" ry="34"/><ellipse cx="605" cy="82" rx="95" ry="27"/><ellipse cx="675" cy="85" rx="64" ry="31"/></g>
      <path d="M0 392c115-66 229-59 353 0 133 65 251 37 447-28v156H0Z" fill="#426f5c"/>
      <path d="M0 450c139-58 249-29 362 6 120 37 243 13 438-30v94H0Z" fill="#254f46"/>
      <path d="M178 335h229v129H178Z" fill="#e5d1a3"/>
      <path d="m155 339 137-70 139 70Z" fill="#9b4c3d"/>
      <path d="m192 288 100-66 101 66Z" fill="#ae573e"/>
      <path d="M214 336h52v126h-52Zm89 0h83v126h-83Z" fill="#684a3f"/>
      <path d="M357 278h44v-67h-44Z" fill="#c36143"/>
      <path d="m338 220 41-54 43 54Z" fill="#e5c370"/>
      <path d="M451 373c121-79 207-38 349-115v262H451Z" fill="#315e51"/>
      <path d="M495 422c72-46 141-74 273-125" fill="none" stroke="#d6bd8e" stroke-width="30" stroke-linecap="round"/>
      <g stroke="#f6e9c7" stroke-width="4"><path d="M455 111v130"/><path d="m435 130 42 17m-42 14 42 17m-42 15 42 17m-43-91-29 17m30 14-29 17m30 14-30 17"/></g>
      <path d="m452 108 40 15-36 10Z" fill="#d15f48"/>
    `,
    guilin: `
      <rect width="800" height="520" fill="#d7e4d2"/>
      <circle cx="660" cy="103" r="50" fill="#f1d59a"/>
      <path d="M0 364c26-19 32-87 50-87s32 68 58 87Zm82 0c32-24 45-152 72-152s50 128 77 152Zm146 0c29-21 34-104 55-104s31 83 58 104Zm89 0c29-24 47-115 73-115s45 91 77 115Zm143 0c28-21 37-93 60-93s32 72 61 93Zm108 0c28-22 42-133 68-133s44 111 70 133Z" fill="#709681"/>
      <path d="M0 374c135-29 220 24 350 17 143-8 271-48 450-12v141H0Z" fill="#78aaa0"/>
      <path d="M0 433c131-38 280 9 422 6 137-4 241-33 378-28v109H0Z" fill="#3d7c76"/>
      <path d="M0 485c188-45 309 15 497 4 110-7 191-23 303-19v50H0Z" fill="#245e5c"/>
      <path d="M318 395c73-19 154-20 257-3-81 36-175 37-257 3Z" fill="#e8d3a6"/>
      <path d="m366 389 151-3-38 31-99 2Z" fill="#a45c40"/>
      <path d="M474 378v-73m-4 19 52-29-51 3Z" fill="#5b5242"/>
      <path d="m170 448 83-4-24 20-66 2Z" fill="#e9dfc2"/>
      <path d="m573 453 96-4-24 22-80 2Z" fill="#d9c595"/>
      <path d="M62 521c-12-77-1-133 31-174-6 69 4 109 29 157 12-50 36-89 71-117-17 48-28 93-33 134Z" fill="#1c5147"/>
    `,
  };

  window.sceneArt = function (scene, label) {
    return `<svg class="scene-art" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${
      label || "旅行目的地图画"
    }">${scenes[scene] || scenes.dali}</svg>`;
  };
})();
