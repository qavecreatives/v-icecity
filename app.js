/* Icons: Hugeicons free Stroke Rounded (MIT, (c) 2025 Hugeicons) and Iconoir snow-flake, warning-triangle, arrow-up, long-arrow-up-left, long-arrow-up-right, nav-arrow-left, share-ios, plus-square (MIT, (c) 2021 Luca Burgio). */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const M=window.Motion||null;
/* Motion takes elements, arrays and NodeLists; an HTMLCollection is silently treated as a plain object */
const anim=(el,kf,o)=>{if(!el||!M||!M.animate)return null;if(reduce){if(!kf.opacity)return null;kf={opacity:kf.opacity};o={duration:.15}}if(el instanceof HTMLCollection)el=[...el];try{return M.animate(el,kf,o)}catch(e){return null}};
/* this Motion build has no .finished; its controls are themselves awaitable */
const ended=a=>a?new Promise(r=>a.then(r,r)):Promise.resolve();
/* bring a floating element in or out; a newer call wins over one still running */
function pop(el,on,dy=8,o={}){
  if(el._on===undefined)el._on=!el.hidden;if(el._on===on)return;el._on=on;const k=el._k=(el._k||0)+1;
  const c=getComputedStyle(el),half=!el.hidden&&M&&c.display!=='none',o0=half?+c.opacity:0,y0=half?new DOMMatrix(c.transform).m42:dy;
  if(on){el.hidden=false;el.style.pointerEvents='';el.style.opacity=o0;const a=anim(el,{opacity:[o0,1],y:[y0,0]},{...spring,...o});if(!a)el.style.opacity='';return a}
  el.style.pointerEvents='none';return ended(anim(el,{opacity:[o0,0],y:[half?y0:0,dy]},{duration:.16,easing:'ease-in'})).then(()=>{if(el._k===k)el.hidden=true}).then(()=>{})}
const stagger=d=>{try{return M&&M.stagger?M.stagger(d):0}catch(e){return 0}};
const spring={type:'spring',stiffness:380,damping:34};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const BASE=new URL('./',document.baseURI).href;
const store={get(k,d){try{const v=localStorage.getItem('vice:'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('vice:'+k,JSON.stringify(v));return true}catch(e){return false}}};
const IC={"pin": "<path d=\"M13.6177 21.367C13.1841 21.773 12.6044 22 12.0011 22C11.3978 22 10.8182 21.773 10.3845 21.367C6.41302 17.626 1.09076 13.4469 3.68627 7.37966C5.08963 4.09916 8.45834 2 12.0011 2C15.5439 2 18.9126 4.09916 20.316 7.37966C22.9082 13.4393 17.599 17.6389 13.6177 21.367Z\"/><path d=\"M15.5 11C15.5 12.933 13.933 14.5 12 14.5C10.067 14.5 8.5 12.933 8.5 11C8.5 9.067 10.067 7.5 12 7.5C13.933 7.5 15.5 9.067 15.5 11Z\"/>", "plus": "<path d=\"M12 4V20M20 12H4\"/>", "minus": "<path d=\"M20 12L4 12\"/>", "gps": "<path d=\"M20.5137 12C20.5137 16.6944 16.7081 20.5 12.0137 20.5C7.31925 20.5 3.51367 16.6944 3.51367 12C3.51367 7.30558 7.31925 3.5 12.0137 3.5C16.7081 3.5 20.5137 7.30558 20.5137 12Z\"/><path d=\"M22.5 12H20.5\"/><path d=\"M3.5 12H1.5\"/><path d=\"M12 1.5L12 3.5\"/><path d=\"M12 20.5V22.5\"/><path d=\"M15 12C15 13.6569 13.6568 15 12 15C10.3431 15 8.99995 13.6569 8.99995 12C8.99995 10.3431 10.3431 9 12 9C13.6568 9 15 10.3431 15 12Z\"/>", "tick": "<path d=\"M5 14L8.5 17.5L19 6.5\"/>", "copy": "<path d=\"M7.5 14.5C7.5 11.2002 7.5 9.55025 8.52513 8.52513C9.55025 7.5 11.2002 7.5 14.5 7.5C17.7998 7.5 19.4497 7.5 20.4749 8.52513C21.5 9.55025 21.5 11.2002 21.5 14.5C21.5 17.7998 21.5 19.4497 20.4749 20.4749C19.4497 21.5 17.7998 21.5 14.5 21.5C11.2002 21.5 9.55025 21.5 8.52513 20.4749C7.5 19.4497 7.5 17.7998 7.5 14.5Z\"/><path d=\"M7.5 16.5C6.10355 16.5 5.40533 16.5 4.84402 16.3036C3.83866 15.9518 3.0482 15.1613 2.69641 14.156C2.5 13.5947 2.5 12.8964 2.5 11.5V9.5C2.5 6.20017 2.5 4.55025 3.52513 3.52513C4.55025 2.5 6.20017 2.5 9.5 2.5H11.5C12.8964 2.5 13.5947 2.5 14.156 2.69641C15.1613 3.0482 15.9518 3.83866 16.3036 4.84402C16.5 5.40533 16.5 6.10355 16.5 7.5\"/>", "thermo": "<path d=\"M17.5 22C19.7091 22 21.5 20.2091 21.5 18C21.5 16.9335 21.0827 15.9646 20.4024 15.2475C19.8957 14.7134 19.6423 14.4463 19.5712 14.2679C19.5 14.0895 19.5 13.8535 19.5 13.3815V4C19.5 2.89543 18.6046 2 17.5 2C16.3954 2 15.5 2.89543 15.5 4V13.3815C15.5 13.8535 15.5 14.0895 15.4288 14.2679C15.3577 14.4463 15.1043 14.7134 14.5976 15.2475C13.9173 15.9646 13.5 16.9335 13.5 18C13.5 20.2091 15.2909 22 17.5 22Z\"/><path d=\"M9.04545 5V8.65625M9.04545 8.65625V14.3438M9.04545 8.65625L11.0909 6.625M9.04545 8.65625L7 6.625M9.04545 14.3438L9.04546 18M9.04545 14.3438L7 16.375M9.04545 14.3438L11.0909 16.375M4.13636 9.46875L6.18182 11.5M6.18182 11.5L4.13636 13.5312M6.18182 11.5H11.5M6.18182 11.5H2.5\"/>", "back": "<path d=\"M15 6L9 12L15 18\"/>", "up": "<path d=\"M12 21L12 3M12 3L20.5 11.5M12 3L3.5 11.5\"/>", "flake": "<path d=\"M3 7L6.5 9M21 17L17.5 15M12 12L6.5 9M12 12L6.5 15M12 12V5M12 12V18.5M12 12L17.5 15M12 12L17.5 9M12 2V5M12 22V18.5M21 7L17.5 9M3 17L6.5 15M6.5 9L3 10M6.5 9L6 5.5M6.5 15L3 14M6.5 15L6 18.5M12 5L9.5 4M12 5L14.5 4M12 18.5L14.5 20M12 18.5L9.5 20M17.5 15L18 18.5M17.5 15L21 14M17.5 9L21 10M17.5 9L18 5.5\"/>", "warn": "<g transform=\"translate(0 -1.5)\"><path d=\"M20.0429 21H3.95705C2.41902 21 1.45658 19.3364 2.22324 18.0031L10.2662 4.01533C11.0352 2.67792 12.9648 2.67791 13.7338 4.01532L21.7768 18.0031C22.5434 19.3364 21.581 21 20.0429 21Z\"/><path d=\"M12 9V13\"/><path d=\"M12 17.01L12.01 16.9989\"/></g>", "skate": "<path d=\"M8.56559 14.3288C8.08922 14.6288 7.92574 15.1945 7.89059 15.7282C7.84662 16.3961 7.82464 16.73 7.68044 16.865C7.53624 17 7.2639 17 6.71922 17H4.90055C4.44232 17 4.21321 17 4.06634 16.851C3.91948 16.7021 3.92279 16.4683 3.92941 16.0007C3.93897 15.3255 3.88445 14.5268 3.49482 13.5C3.45895 13.4054 3.42023 13.309 3.37845 13.2105C2.45392 11.0305 3.44009 9.19682 4.0359 8.21888C4.51254 7.43652 4.80002 6.26667 4.65225 5.44804C6.77249 2.92168 10.2822 2.83339 11.7752 3.10505C11.9396 4.6942 13.0079 8.68748 14.9597 10.4193C16.9115 12.151 21 12.92 21 14.4736C21 15.8943 20.3714 17 18.8254 17H14.0587C13.0389 17 12.529 17 12.0558 16.8376C11.5825 16.6752 11.18 16.3622 10.3751 15.7361L8.58332 14.3426C8.57738 14.3379 8.57147 14.3333 8.56559 14.3288C7.51 13.5078 7.47974 13.5 6.12759 13.5H3.49482\"/><path d=\"M13.5 9.5L13 10\"/><path d=\"M12.5 7L11 7.5\"/><path d=\"M20.0293 17L20.6302 17.8C21.6792 19.1963 22.2036 19.8944 21.9268 20.4472C21.6499 21 20.7758 21 19.0276 21H2\"/><path d=\"M15 17V21M6 17V21\"/>", "settings": "<path d=\"M3.95631 10.5829L3.03254 9.07084C2.74505 8.60024 2.7389 8.00978 3.01652 7.5333L3.63533 6.47124C3.90953 6.00064 4.41721 5.71571 4.96162 5.7269L6.69131 5.76245C6.92616 5.76728 7.15379 5.68727 7.34333 5.54846C7.79531 5.21745 8.28334 4.93276 8.80042 4.70139C9.01191 4.60675 9.19222 4.45165 9.30469 4.24903L10.1203 2.77965C10.3847 2.30328 10.8865 2.00781 11.4312 2.00781H12.6937C13.2384 2.00781 13.7403 2.30329 14.0047 2.77966L14.8202 4.24902C14.9327 4.45165 15.113 4.60675 15.3245 4.70139C15.8416 4.93274 16.3296 5.2174 16.7815 5.54838C16.9711 5.68718 17.1987 5.76718 17.4336 5.76235L19.1634 5.72676C19.7078 5.71557 20.2155 6.00049 20.4897 6.47111L21.1085 7.53314C21.3862 8.00963 21.38 8.60009 21.0925 9.07068L20.1687 10.5828C20.0481 10.7803 20.002 11.0134 20.0235 11.2439C20.0707 11.7486 20.0707 12.267 20.0235 12.7717C20.002 13.0022 20.0481 13.2353 20.1687 13.4329L21.0924 14.9448C21.3799 15.4154 21.3861 16.0058 21.1084 16.4823L20.4896 17.5444C20.2154 18.015 19.7077 18.2999 19.1633 18.2887L17.4338 18.2531C17.1989 18.2483 16.9713 18.3283 16.7817 18.4671C16.3297 18.7982 15.8416 19.0829 15.3245 19.3142C15.113 19.4089 14.9327 19.564 14.8202 19.7666L14.0047 21.236C13.7403 21.7123 13.2384 22.0078 12.6937 22.0078H11.4312C10.8866 22.0078 10.3847 21.7123 10.1203 21.236L9.30468 19.7665C9.19222 19.5639 9.01191 19.4088 8.80042 19.3142C8.28329 19.0828 7.79519 18.798 7.34316 18.467C7.15362 18.3282 6.92597 18.2482 6.69111 18.253L4.96175 18.2886C4.41733 18.2998 3.90963 18.0148 3.63543 17.5442L3.01663 16.4822C2.739 16.0057 2.74515 15.4152 3.03264 14.9446L3.95631 13.4327C4.07699 13.2351 4.12309 13.002 4.10154 12.7715C4.05437 12.267 4.05438 11.7486 4.10154 11.244C4.12308 11.0135 4.07699 10.7805 3.95631 10.5829Z\"/><circle cx=\"12.0625\" cy=\"12.0078\" r=\"3.5\"/>", "camera": "<path d=\"M12.6974 3.5H11.303C10.5884 3.5 10.2311 3.5 9.91067 3.612C9.71499 3.68039 9.53113 3.77879 9.36568 3.90367C9.09474 4.10816 8.89655 4.40544 8.50018 5L8.50017 5.00001C8.29717 5.30453 7.99794 5.75337 7.87867 5.87871C7.58314 6.18927 7.19563 6.39666 6.77329 6.47029C6.60284 6.5 6.41985 6.5 6.05387 6.5C5.07379 6.5 4.58376 6.5 4.18307 6.61342C3.18074 6.89716 2.39734 7.68055 2.1136 8.68289C2.00018 9.08357 2.00018 9.57361 2.00018 10.5537V14.5C2.00018 17.3284 2.00018 18.7426 2.87886 19.6213C3.75754 20.5 5.17176 20.5 8.00018 20.5H16.0002C18.8286 20.5 20.2428 20.5 21.1215 19.6213C22.0002 18.7426 22.0002 17.3284 22.0002 14.5V10.5537C22.0002 9.57361 22.0002 9.08357 21.8868 8.68289C21.603 7.68055 20.8196 6.89716 19.8173 6.61342C19.4166 6.5 18.9266 6.5 17.9465 6.5C17.5805 6.5 17.3975 6.5 17.2271 6.47029C16.8047 6.39666 16.4172 6.18927 16.1217 5.87871C16.0024 5.75336 15.7032 5.30451 15.5002 5C15.1038 4.40544 14.9056 4.10816 14.6347 3.90367C14.4692 3.77879 14.2854 3.68039 14.0897 3.612C13.7693 3.5 13.412 3.5 12.6974 3.5Z\"/><path d=\"M16.0002 13C16.0002 15.2091 14.2093 17 12.0002 17C9.79104 17 8.00018 15.2091 8.00018 13C8.00018 10.7909 9.79104 9 12.0002 9C14.2093 9 16.0002 10.7909 16.0002 13Z\"/><path d=\"M19.1252 9.5H19.0002M19.2502 9.5C19.2502 9.63807 19.1383 9.75 19.0002 9.75C18.8621 9.75 18.7502 9.63807 18.7502 9.5C18.7502 9.36193 18.8621 9.25 19.0002 9.25C19.1383 9.25 19.2502 9.36193 19.2502 9.5Z\"/>", "del": "<path d=\"M18.8516 16.3743L19.5 6H4.5L5.14839 16.3743C5.315 19.0401 5.39831 20.373 6.26426 21.1865C7.13021 22 8.46571 22 11.1367 22H12.8633C15.5343 22 16.8698 22 17.7357 21.1865C18.6017 20.373 18.685 19.0401 18.8516 16.3743Z\"/><path d=\"M16 6H21M16 6L15.3778 4.34082C15.0007 3.33524 14.8122 2.83245 14.4402 2.50292C14.3213 2.39765 14.1904 2.3069 14.0501 2.2326C13.6109 2 13.074 2 12 2C10.926 2 10.3891 2 9.9499 2.2326C9.8096 2.3069 9.67865 2.39765 9.55982 2.50292C9.18783 2.83245 8.99928 3.33524 8.62219 4.34082L8 6M16 6H8M3 6H8\"/><path d=\"M9.5 11V17M14.5 11V17\"/>", "edit": "<path d=\"M16.4249 4.60509L17.4149 3.6151C18.2351 2.79497 19.5648 2.79497 20.3849 3.6151C21.205 4.43524 21.205 5.76493 20.3849 6.58507L19.3949 7.57506M16.4249 4.60509L9.76558 11.2644C9.25807 11.772 8.89804 12.4078 8.72397 13.1041L8 16L10.8959 15.276C11.5922 15.102 12.228 14.7419 12.7356 14.2344L19.3949 7.57506M16.4249 4.60509L19.3949 7.57506\"/><path d=\"M18.9999 13.5C18.9999 16.7875 18.9999 18.4312 18.092 19.5376C17.9258 19.7401 17.7401 19.9258 17.5375 20.092C16.4312 21 14.7874 21 11.4999 21H11C7.22876 21 5.34316 21 4.17159 19.8284C3.00003 18.6569 3 16.7712 3 13V12.5C3 9.21252 3 7.56879 3.90794 6.46244C4.07417 6.2599 4.2599 6.07417 4.46244 5.90794C5.56879 5 7.21252 5 10.5 5\"/>", "user": "<path d=\"M18.4984 19.1511C17.3377 17.4018 15.2947 16.2009 12.9313 16.0569L11.9984 16C11.6652 16.0083 11.3547 16.0194 11.0617 16.0325C8.71722 16.1376 6.66598 17.3796 5.5 19.1511\"/><path d=\"M14.9961 10C14.9961 11.6569 13.6529 13 11.9961 13C10.3392 13 8.99609 11.6569 8.99609 10C8.99609 8.34315 10.3392 7 11.9961 7C13.6529 7 14.9961 8.34315 14.9961 10Z\"/><path d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 12C8 18 12 22 12 22C12 22 16 18 16 12C16 6 12 2 12 2C12 2 8 6 8 12Z\"/><path d=\"M21 15H3\"/><path d=\"M21 9H3\"/>", "offline": "<path d=\"M8.5 15.9996C9.36651 15.1331 10.4207 14.642 11.5 14.5264\"/><path d=\"M5.5 12.5C8.67327 9.32673 12.6221 8.67087 16 10.5324\"/><path d=\"M2 8.5C8.31579 3.16669 15.6842 3.16668 22 8.49989\"/><path d=\"M21.0002 13.5L15.0002 19.5M21.0002 19.5L15.0002 13.5\"/>", "share": "<path d=\"M20 13V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V13\"/><path d=\"M12 15V3M12 3L8.5 6.5M12 3L15.5 6.5\"/>", "addsq": "<path d=\"M9 12H12M15 12H12M12 12V9M12 12V15\"/><path d=\"M21 3.6V20.4C21 20.7314 20.7314 21 20.4 21H3.6C3.26863 21 3 20.7314 3 20.4V3.6C3 3.26863 3.26863 3 3.6 3H20.4C20.7314 3 21 3.26863 21 3.6Z\"/>", "undo": "<path d=\"M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C8.66873 3 5.76018 4.80989 4.20404 7.5\"/><path d=\"M3 3V4.27816C3 6.47004 3 7.56599 3.70725 8.16512C4.4145 8.76425 5.49553 8.58408 7.6576 8.22373L9 8\"/>", "close": "<path d=\"M18.9991 19L5 5.00098\"/><path d=\"M19 5L5.00092 18.999\"/>", "image": "<path d=\"M3 16L7.46967 11.5303C7.80923 11.1908 8.26978 11 8.75 11C9.23022 11 9.69077 11.1908 10.0303 11.5303L14 15.5M15.5 17L14 15.5M21 16L18.5303 13.5303C18.1908 13.1908 17.7302 13 17.25 13C16.7698 13 16.3092 13.1908 15.9697 13.5303L14 15.5\"/><path d=\"M15.5 8C15.7761 8 16 7.77614 16 7.5C16 7.22386 15.7761 7 15.5 7M15.5 8C15.2239 8 15 7.77614 15 7.5C15 7.22386 15.2239 7 15.5 7M15.5 8V7\"/><path d=\"M3.69797 19.7472C2.5 18.3446 2.5 16.2297 2.5 12C2.5 7.77027 2.5 5.6554 3.69797 4.25276C3.86808 4.05358 4.05358 3.86808 4.25276 3.69797C5.6554 2.5 7.77027 2.5 12 2.5C16.2297 2.5 18.3446 2.5 19.7472 3.69797C19.9464 3.86808 20.1319 4.05358 20.302 4.25276C21.5 5.6554 21.5 7.77027 21.5 12C21.5 16.2297 21.5 18.3446 20.302 19.7472C20.1319 19.9464 19.9464 20.1319 19.7472 20.302C18.3446 21.5 16.2297 21.5 12 21.5C7.77027 21.5 5.6554 21.5 4.25276 20.302C4.05358 20.1319 3.86808 19.9464 3.69797 19.7472Z\"/>", "search": "<path d=\"M17 17L21 21\"/><path d=\"M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z\"/>", "coffee": "<path d=\"M5 7L6.7602 17.4048C7.06616 19.2134 7.21914 20.1177 7.76007 20.7417C9.21438 22.4194 14.7856 22.4194 16.2399 20.7417C16.7809 20.1177 16.9338 19.2134 17.2398 17.4048L19 7\"/><path d=\"M5 7L5.74278 5.2876C6.35168 3.88385 6.65613 3.18197 7.29101 2.7856C8.88049 1.79324 14.9452 1.68444 16.709 2.7856C17.3439 3.18197 17.6483 3.88385 18.2572 5.2876L19 7\"/><path d=\"M4 7H20\"/><ellipse cx=\"12\" cy=\"14.5\" rx=\"2\" ry=\"2.5\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 8V12L14 14\"/>", "shop": "<path d=\"M3.50002 10V15C3.50002 17.8284 3.50002 19.2426 4.37869 20.1213C5.25737 21 6.67159 21 9.50002 21H14.5C17.3284 21 18.7427 21 19.6213 20.1213C20.5 19.2426 20.5 17.8284 20.5 15V10\"/><path d=\"M17 7.50184C17 8.88255 15.8807 9.99997 14.5 9.99997C13.1193 9.99997 12 8.88068 12 7.49997C12 8.88068 10.8807 9.99997 9.50002 9.99997C8.1193 9.99997 7.00002 8.88068 7.00002 7.49997C7.00002 8.88068 5.82655 9.99997 4.37901 9.99997C3.59984 9.99997 2.90008 9.67567 2.42 9.16087C1.59462 8.2758 2.12561 6.97403 2.81448 5.98842L3.20202 5.45851C4.08386 4.2527 4.52478 3.6498 5.16493 3.32494C5.80508 3.00008 6.55201 3.00018 8.04587 3.00038L15.9551 3.00143C17.4485 3.00163 18.1952 3.00173 18.8351 3.32658C19.475 3.65143 19.9158 4.25414 20.7974 5.45957L21.1855 5.99029C21.8744 6.97589 22.4054 8.27766 21.58 9.16273C21.0999 9.67754 20.4002 10.0018 19.621 10.0018C18.1734 10.0018 17 8.88255 17 7.50184Z\"/><path d=\"M14.9971 17C14.3133 17.6072 13.2247 18 11.9985 18C10.7723 18 9.68376 17.6072 9 17\"/>", "food": "<path d=\"M15 10L4 21.001\"/><path d=\"M17.9999 3.00098L14.9999 6.00098C14.4547 6.54623 14.1821 6.81885 14.0363 7.11295C13.759 7.6725 13.759 8.32945 14.0363 8.88901C14.1821 9.1831 14.4547 9.45573 14.9999 10.001C15.5452 10.5462 15.8178 10.8189 16.1119 10.9646C16.6715 11.2419 17.3284 11.2419 17.888 10.9646C18.1821 10.8189 18.4547 10.5462 18.9999 10.001L21.9999 7.00098\"/><path d=\"M20 4.99902L17 7.99902\"/><path d=\"M8.84473 9.84571C7.47968 11.2108 5.60771 11.552 3.90145 9.84571C2.19514 8.13939 1.30058 5.03166 2.66563 3.66661C4.03069 2.30156 7.13841 3.19611 8.84473 4.90243C10.551 6.60868 10.2098 8.48065 8.84473 9.84571ZM8.84473 9.84571L20 21.001\"/>", "train": "<path d=\"M4 11V10C4 6.22876 4 4.34315 5.17157 3.17157C6.34315 2 8.22876 2 12 2C15.7712 2 17.6569 2 18.8284 3.17157C20 4.34315 20 6.22876 20 10V11C20 14.7712 20 16.6569 18.8284 17.8284C17.6569 19 15.7712 19 12 19C8.22876 19 6.34315 19 5.17157 17.8284C4 16.6569 4 14.7712 4 11Z\"/><path d=\"M4 12C4 12 7.73333 13 12 13C16.2667 13 20 12 20 12\"/><path d=\"M7 19L5 22\"/><path d=\"M17 19L19 22\"/><path d=\"M4.5 16H6.5\"/><path d=\"M17.5 16H19.5\"/><path d=\"M5 5H19\"/>", "walk": "<path d=\"M6 12.5L7.73811 9.89287C7.91034 9.63452 8.14035 9.41983 8.40993 9.26578L10.599 8.01487C11.1619 7.69323 11.8483 7.67417 12.4282 7.9641C13.0851 8.29255 13.4658 8.98636 13.7461 9.66522C14.2069 10.7814 15.3984 12 18 12\"/><path d=\"M13 9L11.7772 14.5951M10.5 8.5L9.77457 11.7645C9.6069 12.519 9.88897 13.3025 10.4991 13.777L14 16.5L15.5 21\"/><path d=\"M9.5 16L9 17.5L6.5 20.5\"/><path d=\"M15 4.5C15 5.32843 14.3284 6 13.5 6C12.6716 6 12 5.32843 12 4.5C12 3.67157 12.6716 3 13.5 3C14.3284 3 15 3.67157 15 4.5Z\"/>", "left": "<path d=\"M10.25 4.75L6.75 8.25L10.25 11.75M6.75 8.25L12.75 8.25C14.9591 8.25 16.75 10.0409 16.75 12.25V19.25\"/>", "right": "<path d=\"M13.25 4.75L16.75 8.25L13.25 11.75M16.75 8.25L10.75 8.25C8.54086 8.25 6.75 10.0409 6.75 12.25L6.75 19.25\"/>"};
const ic=(n,z=20)=>`<svg class="i" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
$$('svg[data-ic]').forEach(s=>s.innerHTML=IC[s.dataset.ic]);

/* ---------- language ---------- */
const T={
en:{pick:'Pick a city',tagline:'Flag icy pavements. See them before you slip.',useLoc:'Use my location',search:'Search any city',popular:'Popular',previewCities:'Preview cities',results:'Results',nothing:'Nothing found',searchFail:'Search failed, try again',searchHosted:'Search works in the hosted app',searchOffline:'Search needs a connection',close:'Close',report:'Report ice',
nearYou:'Reports near you',nearCenter:'Reports near map center',active:'Active',treated:'Treated',all:'All',mine:'My reports',settings:'Settings',emptyActive:'No ice reported here. Walk on.',emptyOffline:'This city is not saved on your phone yet. Reports load when you are back online.',emptyTreated:'Nothing treated yet.',emptyMine:"You haven't reported anything yet. Spot ice? Tap Report ice.",sample:'Sample',you:'You',
demoNote:'Sample reports are generated on real streets for the demo. Your reports and changes stay on this device.',back:'Back',sev1:'Slippery',sev2:'Very slippery',sev3:'Ice rink',stretch:'about {n} m stretch',
now:'just now',min:'{n} min ago',hr:'{n} h ago',day1:'1 day ago',days:'{n} days ago',stillQ:'Still icy?',icedQ:'Iced over again?',confirms:'{n} confirms',confirm1:'1 confirm',btnStill:'Still icy',btnTreated:"It's treated",btnIced:'Iced over again',status:'Status',notify:'Notify responsible party',notifyAgain:'Notify again',
reported:'Reported',reportedYou:'Reported by you',notified:'Responsible party notified',sand:'Treated with sand',salt:'Treated with salt',confirmed:'Confirmed still icy',marked:'Marked as treated',iced:'Iced over again',sentTo:'Sent to {p}',edited:'Edited',
step1:'Step 1 of 2 · Path',tapStart:'Tap where the ice starts',tapNext:'Tap along the path, then where it ends',tapMore:'Add a bend, or press Done',loadingCity:'Loading {c}',here2:'Your location',drawn:'{m} m marked',drawT:'Draw the icy path',pathMore:'The line follows mapped pavements between your taps.',pathStraight:'No connected pavement on the map here, so the line is straight.',barsAlt:'Temperature for the next 12 hours, from {a} to {b} degrees',pathHelp:'Tap the map to drop points along the icy path: start, any bends, then the end.',points:'{n} points · about {m} m',done:'Done',pathKeys:'Keyboard: arrows move the map, Enter drops a point.',panel:'Report panel',finding:'Finding you…',notHere:'You are not in {c} right now.',goThere:'Go to my city',mapFail:'The map did not load. Check your connection and try again.',again:'Try again',saveFail:'Not saved, this device is out of storage. Free some space and try again.',undoPt:'Undo point',here:"I'm standing on it",cancel:'Cancel',locPreview:'Location is not available in this preview.',
step2:'Step 2 of 2 · How bad',where:'Where',wherePh:'Street or landmark',noteL:'Note (optional)',notePh:'e.g. by the bakery, under the bridge',photo:'Add photo',photoRm:'Remove',mark:'Mark hazard',stamp:'Hazard marked',save:'Save changes',edit:'Edit',del:'Delete',delQ:'Delete this report?',delSub:'It will be removed from this device.',keep:'Keep',deleted:'Report deleted',undo:'Undo',editTitle:'Edit report',
notifyLbl:'Notify',who:"Who's responsible?",best:'Best guess',p_city:'City road authority',p_city_d:'Streets, main pavements, public squares',p_property:'Property manager',p_property_d:'Pavement right next to a building or estate',p_transit:'Transit operator',p_transit_d:'Stops, platforms, station entrances',
message:'Message',copy:'Copy',sent:'Mark as sent',copied:'Message copied',selCopy:'Select the text and copy it',loggedSent:'Logged as sent',notifyNote:"The app guesses who's responsible from the type of street. Check your city's contact before sending.",
msg:"Hello,\n\nI'd like to report a slippery, icy stretch of pavement that needs treatment.\n\nWhere: {street}, {city}\nMap: {url}\nHow bad: {sev} (about {n} m)\nReported: {when}{note}\n\nCould you please clear it or treat it with sand or salt?\n\nThank you.",msgNote:'\nNote: {note}',
next12:'Next 12 hours',riskHigh:'Black ice risk high',riskChip:'Black ice risk high',freezing:'Freezing',low:'Low ice risk',descHigh:'{t}° now. Wet ground and temperatures around zero: ice can form without looking like ice.',descMed:'{t}° now. Below or near zero, so any wet patches will freeze.',descLow:'{t}° now. Temperatures stay above freezing.',bars:'Icicles hang from 0°. The longer the icicle, the colder the hour. A drop marks rain or snow.',wxBy:'Weather data by Open-Meteo.com',noFc:'No forecast',fcNA:'Forecast not available.',sampleData:'Sample data',asOf:'Saved forecast from {time}',
thanks:'Thanks, confirmed',markedT:'Marked as treated',locNA:'Location is not available in this preview',locBlocked:'Location blocked. You can still tap the map.',storageFull:"Couldn't save the photo, storage is full",saved:'Saved',photoErr:"Couldn't read that photo",
offline:'Offline · showing saved reports',online:'Back online',modeTag:'Preview · placeholder map, sample data',
language:'Language',install:'Install the app',iosSteps1:'On iPhone, open this page in Safari and tap',iosShare:'Share',iosSteps2:'Then choose',iosAdd:'Add to Home Screen',android:'On Android, open the browser menu and tap Install app.',installed:'Installed. You are using the app ✓',demo:'Demo data',reset:'Refresh sample reports',resetDone:'Sample reports refreshed',about:'About',aboutTxt:'ICE CITY is a concept demo by QaveCreatives. Your reports, photos and settings stay on this device. The map, search and weather services see your IP address and the place you look up.',
sNearYou:'Sample reports near you',sNearCenter:'Sample reports near map center',privacy:'Privacy',terms:'Terms',creditsL:'Credits',ovNote:'A concept demo: the ice reports are samples. Your location is only used to place you on the map and plan routes.',
data:'Your data',dataTxt:'Reports, photos, recent places and saved maps, all kept on this device.',erase:'Erase my data',eraseQ:'Erase everything?',eraseSub:'Your reports, photos, places and saved maps are removed from this device. This cannot be undone.',eraseYes:'Erase',
sampleSend:'This is a sample report, not real ice. Please do not send it to anyone.',sampleRoute:'This demo routes around sample reports, so watch the pavement itself.',riskNote:'An estimate from temperature and recent rain, not a measurement of the pavement.',
photoOf:'Photo of the ice: {s}',photoNew:'Your photo of the ice',sevL:'How bad is it',mapL:'Map',cityEvery:'Search everywhere: {q}',cityFound:'{h}: {n}',
unnamed:'Unnamed footpath',unnamedSpot:'Unnamed spot',comp:['N','NE','E','SE','S','SW','W','NW'],zin:'Zoom in',zout:'Zoom out',locate:'My location',changeCity:'Change city',forecast:'Freeze forecast',expand:'Expand panel',
find:'Find a place or street',findFrom:'Where do you start?',clear:'Clear',recent:'Recent',coffeeNear:'Coffee nearby',street:'Street',findNone:'No place by that name in {c}',findWide:'Search all of {c}',finding2:'Searching',findOff:'You are offline, so only saved areas can be searched',
from:'From',myLoc:'My location',center:'{c} center',locating:'Finding you',closeRoute:'Close route',clearWay:'No reported ice',leastIce:'Least ice',quickest:'Quickest',onlyWay:'Quickest way',minutes:'{n} min',iceOn:'{n} m of ice',longer:'{n} m longer',
way:'Directions',walkway:'Footpath',turn_go:'Start on',turn_on:'Continue on',turn_left:'Left onto',turn_right:'Right onto',arriveAt:'You are there',
clearNote:'Clear of everything reported so far. Unreported ice is still possible.',unknownNote:'Nobody has reported ice near this route, so treat it as unchecked, not as clear.',iceNote:'Every way there crosses reported ice. This one has the least.',
farWalk:'{d} in a straight line is too far to plan on foot. Pick a closer start.',noWay:'No walkable way found between these two points.',hereAlready:'You are already there.',routeFail:"The streets for this route didn't load.",changeStart:'Change start',awayStart:'You are not in {c}, so the route starts in the center.',
k_cafe:'Café',k_bakery:'Bakery',k_restaurant:'Restaurant',k_fast_food:'Fast food',k_bar:'Bar',k_beer:'Pub',k_pharmacy:'Pharmacy',k_grocery:'Groceries',k_shop:'Shop',k_clothing_store:'Clothes shop',k_hospital:'Hospital',k_doctors:'Doctor',k_dentist:'Dentist',k_lodging:'Hotel',k_museum:'Museum',k_railway:'Station',k_bus:'Bus stop',k_entrance:'Metro entrance',k_cinema:'Cinema',k_theatre:'Theatre',k_library:'Library',k_park:'Park',k_garden:'Garden',k_ice_cream:'Ice cream',k_post:'Post office',k_bank:'Bank',k_school:'School',k_college:'University',k_attraction:'Sight',k_castle:'Castle',k_monument:'Monument',k_art_gallery:'Gallery',k_place_of_worship:'Place of worship',k_office:'Office',k_town_hall:'Public building',k_sports_centre:'Sports centre',k_hairdresser:'Hairdresser',k_address:'Address',k_area:'Area',
t_what:'What',t_where:'Where',t_when:'When',t_how:'How',t_skip:'Skip',t_next:'Next',t_done:'Got it',tourBox:'How it works',tourGo:'Show the tour',
t_what_t:'Glowing lines are ice',t_what_p:'Each one marks an icy stretch of pavement. Tap it for details, or to say it is still there.',
t_where_t:'Walk around the ice',t_where_p:'Type a café, a shop or a street. The white route avoids reported ice.',
t_when_t:'Check before you go out',t_when_p:'Tap the temperature to see the ice risk for the next 12 hours.',
t_how_t:'Spot ice? Report it',t_how_p:'Tap where the ice starts and where it ends, then choose how bad it is.'},
pl:{pick:'Wybierz miasto',tagline:'Zgłaszaj oblodzone chodniki. Zobacz je, zanim się poślizgniesz.',useLoc:'Użyj mojej lokalizacji',search:'Wyszukaj dowolne miasto',popular:'Popularne',previewCities:'Miasta w podglądzie',results:'Wyniki',nothing:'Nic nie znaleziono',searchFail:'Wyszukiwanie nie powiodło się, spróbuj ponownie',searchHosted:'Wyszukiwanie działa w opublikowanej aplikacji',searchOffline:'Wyszukiwanie wymaga internetu',close:'Zamknij',report:'Zgłoś lód',
nearYou:'Zgłoszenia w pobliżu',nearCenter:'Zgłoszenia przy środku mapy',active:'Aktywne',treated:'Zabezpieczone',all:'Wszystkie',mine:'Moje zgłoszenia',settings:'Ustawienia',emptyActive:'Brak zgłoszeń lodu w okolicy.',emptyOffline:'To miasto nie jest jeszcze zapisane w telefonie. Zgłoszenia wczytają się, gdy wróci internet.',emptyTreated:'Nic jeszcze nie zabezpieczono.',emptyMine:'Nie masz jeszcze zgłoszeń. Widzisz lód? Dotknij Zgłoś lód.',sample:'Przykład',you:'Ty',
demoNote:'Przykładowe zgłoszenia są generowane na prawdziwych ulicach na potrzeby demo. Twoje zgłoszenia i zmiany zostają na tym urządzeniu.',back:'Wstecz',sev1:'Ślisko',sev2:'Bardzo ślisko',sev3:'Lodowisko',stretch:'odcinek ok. {n} m',
now:'przed chwilą',min:'{n} min temu',hr:'{n} godz. temu',day1:'wczoraj',days:'{n} dni temu',stillQ:'Nadal ślisko?',icedQ:'Znowu oblodzone?',confirms:'Potwierdzenia: {n}',confirm1:'Potwierdzenia: 1',btnStill:'Nadal ślisko',btnTreated:'Zabezpieczone',btnIced:'Znowu oblodzone',status:'Status',notify:'Powiadom zarządcę',notifyAgain:'Powiadom ponownie',
reported:'Zgłoszono',reportedYou:'Zgłoszone przez Ciebie',notified:'Powiadomiono zarządcę',sand:'Posypano piaskiem',salt:'Posypano solą',confirmed:'Potwierdzono: nadal ślisko',marked:'Oznaczono jako zabezpieczone',iced:'Znowu oblodzone',sentTo:'Wysłano: {p}',edited:'Edytowano',
step1:'Krok 1 z 2 · Odcinek',tapStart:'Dotknij, gdzie zaczyna się lód',tapNext:'Dotykaj wzdłuż drogi, potem tam, gdzie lód się kończy',tapMore:'Dodaj zakręt albo naciśnij Gotowe',loadingCity:'Wczytuję: {c}',here2:'Twoja lokalizacja',drawn:'Zaznaczono {m} m',drawT:'Narysuj śliski odcinek',pathMore:'Linia prowadzi chodnikami z mapy między punktami.',pathStraight:'Mapa nie ma tu połączonego chodnika, więc linia jest prosta.',barsAlt:'Temperatura na najbliższe 12 godzin, od {a} do {b} stopni',pathHelp:'Dotykaj mapy wzdłuż oblodzonego odcinka: początek, zakręty, a na końcu koniec.',points:'Punkty: {n} · ok. {m} m',done:'Gotowe',pathKeys:'Klawiatura: strzałki przesuwają mapę, Enter stawia punkt.',panel:'Panel zgłoszeń',finding:'Szukam Cię…',notHere:'Nie ma Cię teraz w: {c}.',goThere:'Do mojego miasta',mapFail:'Mapa się nie wczytała. Sprawdź połączenie i spróbuj ponownie.',again:'Spróbuj ponownie',saveFail:'Nie zapisano, brak miejsca na urządzeniu. Zwolnij miejsce i spróbuj ponownie.',undoPt:'Cofnij punkt',here:'Stoję na nim',cancel:'Anuluj',locPreview:'Lokalizacja nie jest dostępna w tym podglądzie.',
step2:'Krok 2 z 2 · Jak bardzo',where:'Gdzie',wherePh:'Ulica lub punkt orientacyjny',noteL:'Notatka (opcjonalnie)',notePh:'np. przy piekarni, pod mostem',photo:'Dodaj zdjęcie',photoRm:'Usuń',mark:'Zgłoś zagrożenie',stamp:'Zgłoszone!',save:'Zapisz zmiany',edit:'Edytuj',del:'Usuń',delQ:'Usunąć to zgłoszenie?',delSub:'Zostanie usunięte z tego urządzenia.',keep:'Zostaw',deleted:'Usunięto zgłoszenie',undo:'Cofnij',editTitle:'Edytuj zgłoszenie',
notifyLbl:'Powiadom',who:'Kto odpowiada?',best:'Przypuszczenie',p_city:'Zarząd dróg miejskich',p_city_d:'Ulice, główne chodniki, place',p_property:'Zarządca nieruchomości',p_property_d:'Chodnik tuż przy budynku lub osiedlu',p_transit:'Przewoźnik komunikacji',p_transit_d:'Przystanki, perony, wejścia na stacje',
message:'Wiadomość',copy:'Kopiuj',sent:'Oznacz jako wysłane',copied:'Skopiowano wiadomość',selCopy:'Zaznacz tekst i skopiuj',loggedSent:'Zapisano jako wysłane',notifyNote:'Aplikacja zgaduje, kto odpowiada, na podstawie typu ulicy. Przed wysłaniem sprawdź właściwy kontakt w swoim mieście.',
msg:'Dzień dobry,\n\nuprzejmie zgłaszam oblodzony, śliski odcinek chodnika, który wymaga posypania.\n\nGdzie: {street}, {city}\nMapa: {url}\nStopień: {sev} (ok. {n} m)\nZgłoszono: {when}{note}\n\nProszę o odśnieżenie lub posypanie piaskiem albo solą.\n\nDziękuję.',msgNote:'\nUwagi: {note}',
next12:'Najbliższe 12 godzin',riskHigh:'Wysokie ryzyko gołoledzi',riskChip:'Ryzyko gołoledzi',freezing:'Mróz',low:'Niskie ryzyko oblodzenia',descHigh:'Teraz {t}°. Mokra nawierzchnia i temperatura w okolicy zera: lód może się tworzyć niezauważalnie.',descMed:'Teraz {t}°. Temperatura w okolicy lub poniżej zera, więc mokre miejsca zamarzną.',descLow:'Teraz {t}°. Temperatura utrzyma się powyżej zera.',bars:'Sople zwisają od 0°. Im dłuższy sopel, tym zimniej. Kropla oznacza deszcz lub śnieg.',wxBy:'Dane pogodowe: Open-Meteo.com',noFc:'Brak prognozy',fcNA:'Prognoza niedostępna.',sampleData:'Dane przykładowe',asOf:'Zapisana prognoza z {time}',
thanks:'Dzięki, potwierdzone',markedT:'Oznaczono jako zabezpieczone',locNA:'Lokalizacja nie jest dostępna w tym podglądzie',locBlocked:'Brak dostępu do lokalizacji. Nadal możesz dotknąć mapy.',storageFull:'Nie udało się zapisać zdjęcia, brak miejsca',saved:'Zapisano',photoErr:'Nie udało się wczytać zdjęcia',
offline:'Offline · zapisane zgłoszenia',online:'Znowu online',modeTag:'Podgląd · zastępcza mapa, dane przykładowe',
language:'Język',install:'Zainstaluj aplikację',iosSteps1:'Na iPhonie otwórz tę stronę w Safari i dotknij',iosShare:'Udostępnij',iosSteps2:'Następnie wybierz',iosAdd:'Do ekranu początkowego',android:'Na Androidzie otwórz menu przeglądarki i wybierz Zainstaluj aplikację.',installed:'Zainstalowano. Korzystasz z aplikacji ✓',demo:'Dane demo',reset:'Odśwież przykładowe zgłoszenia',resetDone:'Odświeżono przykładowe zgłoszenia',about:'O aplikacji',aboutTxt:'ICE CITY to demo koncepcyjne od QaveCreatives. Zgłoszenia, zdjęcia i ustawienia zostają na tym urządzeniu. Usługi mapy, wyszukiwania i pogody widzą Twój adres IP i miejsce, którego szukasz.',
sNearYou:'Przykłady w pobliżu',sNearCenter:'Przykłady przy środku mapy',privacy:'Prywatność',terms:'Regulamin',creditsL:'Źródła',ovNote:'To demo koncepcyjne: zgłoszenia lodu są przykładowe. Lokalizacja służy tylko do pokazania Cię na mapie i wyznaczania tras.',
data:'Twoje dane',dataTxt:'Zgłoszenia, zdjęcia, ostatnie miejsca i zapisane mapy. Wszystko jest tylko na tym urządzeniu.',erase:'Usuń moje dane',eraseQ:'Usunąć wszystko?',eraseSub:'Zgłoszenia, zdjęcia, miejsca i zapisane mapy znikną z tego urządzenia. Nie da się tego cofnąć.',eraseYes:'Usuń',
sampleSend:'To przykładowe zgłoszenie, a nie prawdziwy lód. Nie wysyłaj go nikomu.',sampleRoute:'To demo omija przykładowe zgłoszenia, więc patrz pod nogi.',riskNote:'Szacunek na podstawie temperatury i ostatnich opadów, a nie pomiar chodnika.',
photoOf:'Zdjęcie lodu: {s}',photoNew:'Twoje zdjęcie lodu',sevL:'Jak bardzo ślisko',mapL:'Mapa',cityEvery:'Szukaj wszędzie: {q}',cityFound:'{h}: {n}',
unnamed:'Ścieżka bez nazwy',unnamedSpot:'Miejsce bez nazwy',comp:['Pn','Pn-Wsch','Wsch','Pd-Wsch','Pd','Pd-Zach','Zach','Pn-Zach'],zin:'Przybliż',zout:'Oddal',locate:'Moja lokalizacja',changeCity:'Zmień miasto',forecast:'Prognoza mrozu',expand:'Rozwiń panel',
find:'Znajdź miejsce lub ulicę',findFrom:'Skąd ruszasz?',clear:'Wyczyść',recent:'Ostatnie',coffeeNear:'Kawa w pobliżu',street:'Ulica',findNone:'Brak takiego miejsca: {c}',findWide:'Szukaj w całym mieście: {c}',finding2:'Szukam',findOff:'Brak internetu, więc szukam tylko w zapisanych okolicach',
from:'Start',myLoc:'Moja lokalizacja',center:'Centrum: {c}',locating:'Szukam Cię',closeRoute:'Zamknij trasę',clearWay:'Bez zgłoszonego lodu',leastIce:'Najmniej lodu',quickest:'Najszybsza',onlyWay:'Najszybsza trasa',minutes:'{n} min',iceOn:'{n} m lodu',longer:'{n} m dłużej',
way:'Wskazówki',walkway:'Ścieżka',turn_go:'Start',turn_on:'Dalej',turn_left:'W lewo',turn_right:'W prawo',arriveAt:'Jesteś na miejscu',
clearNote:'Omija wszystko, co dotąd zgłoszono. Niezgłoszony lód nadal może się zdarzyć.',unknownNote:'Nikt nie zgłosił lodu przy tej trasie. To znaczy: niesprawdzona, a nie bezpieczna.',iceNote:'Każda droga przecina zgłoszony lód. Na tej jest go najmniej.',
farWalk:'{d} w linii prostej to za daleko na trasę pieszą. Wybierz bliższy start.',noWay:'Nie ma pieszej drogi między tymi punktami.',hereAlready:'Jesteś już na miejscu.',routeFail:'Nie udało się wczytać ulic dla tej trasy.',changeStart:'Zmień start',awayStart:'Nie ma Cię w tym mieście ({c}), więc trasa zaczyna się w centrum.',
k_cafe:'Kawiarnia',k_bakery:'Piekarnia',k_restaurant:'Restauracja',k_fast_food:'Fast food',k_bar:'Bar',k_beer:'Pub',k_pharmacy:'Apteka',k_grocery:'Spożywczy',k_shop:'Sklep',k_clothing_store:'Odzież',k_hospital:'Szpital',k_doctors:'Lekarz',k_dentist:'Dentysta',k_lodging:'Hotel',k_museum:'Muzeum',k_railway:'Stacja',k_bus:'Przystanek',k_entrance:'Wejście do metra',k_cinema:'Kino',k_theatre:'Teatr',k_library:'Biblioteka',k_park:'Park',k_garden:'Ogród',k_ice_cream:'Lody',k_post:'Poczta',k_bank:'Bank',k_school:'Szkoła',k_college:'Uczelnia',k_attraction:'Atrakcja',k_castle:'Zamek',k_monument:'Pomnik',k_art_gallery:'Galeria',k_place_of_worship:'Miejsce kultu',k_office:'Biuro',k_town_hall:'Budynek publiczny',k_sports_centre:'Centrum sportowe',k_hairdresser:'Fryzjer',k_address:'Adres',k_area:'Okolica',
t_what:'Co',t_where:'Gdzie',t_when:'Kiedy',t_how:'Jak',t_skip:'Pomiń',t_next:'Dalej',t_done:'Jasne',tourBox:'Jak to działa',tourGo:'Pokaż przewodnik',
t_what_t:'Świecące linie to lód',t_what_p:'Każda oznacza oblodzony odcinek chodnika. Dotknij jej, żeby zobaczyć szczegóły albo potwierdzić, że lód nadal tam jest.',
t_where_t:'Omiń lód po drodze',t_where_p:'Wpisz kawiarnię, sklep albo ulicę. Biała trasa omija zgłoszony lód.',
t_when_t:'Sprawdź, zanim wyjdziesz',t_when_p:'Dotknij temperatury, żeby zobaczyć ryzyko oblodzenia na najbliższe 12 godzin.',
t_how_t:'Widzisz lód? Zgłoś go',t_how_p:'Dotknij miejsca, gdzie lód się zaczyna, i miejsca, gdzie się kończy. Potem wybierz, jak jest ślisko.'}};
const surface=()=>$('#map canvas,#sv');
let lang=store.get('lang','en');if(!T[lang])lang='en';
const t=(k,v={})=>{let s=(T[lang][k]??T.en[k]??k);if(typeof s!=='string')return s;for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};
/* spoken names start with what the chip shows */
const names=()=>{$('#cityBtn').setAttribute('aria-label',(city?city.name+', ':'')+t('changeCity'));$('#wx').setAttribute('aria-label',(wx?$('#wxTxt').textContent+', ':'')+t('forecast'))};
function applyLang(){
  document.documentElement.lang=lang;
  $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
  if(city){const p=presets().find(x=>cityId(x)===city.id);if(p&&p.name!==city.name){city.name=p.name;store.set('city',city)}$('#cityName').textContent=city.name}
  $('#cityQ').placeholder=t('search');$('#cityQ').setAttribute('aria-label',t('search'));
  $('#zin').setAttribute('aria-label',t('zin'));$('#zout').setAttribute('aria-label',t('zout'));$('#loc').setAttribute('aria-label',t('locate'));
  surface()?.setAttribute('aria-label',t('mapL'));$('#sheet').setAttribute('aria-label',t('panel'));findText();names();$('#grab').setAttribute('aria-label',t('panel'));
  $('#modeTag').textContent=t('modeTag');$('#offTag').innerHTML=ic('offline',16)+esc(t('offline'));
  $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
}
function setLang(l){lang=l;store.set('lang',l);applyLang();if(wx)paintWx();if(view)show(ui.screen,{},true);if(!$('#cityOv').hidden)renderCities(presets(),t(mode==='live'?'popular':'previewCities'))}

/* ---------- data ---------- */
const SEV={1:{k:'sev1',c:'#70abfe',ic:'flake',w:4},2:{k:'sev2',c:'#eb96e1',ic:'warn',w:5},3:{k:'sev3',c:'#eb96e1',ic:'skate',w:8}};
const PARTIES=['city','property','transit'];
const PRESETS=[{n:{en:'Warsaw',pl:'Warszawa'},s:{en:'Poland',pl:'Polska'},lat:52.2297,lon:21.0122},{n:{en:'Katowice',pl:'Katowice'},s:{en:'Poland',pl:'Polska'},lat:50.2599,lon:19.0216},{n:{en:'Kraków',pl:'Kraków'},s:{en:'Poland',pl:'Polska'},lat:50.0614,lon:19.9366},{n:{en:'Berlin',pl:'Berlin'},s:{en:'Germany',pl:'Niemcy'},lat:52.52,lon:13.405},{n:{en:'Toronto',pl:'Toronto'},s:{en:'Canada',pl:'Kanada'},lat:43.6532,lon:-79.3832},{n:{en:'Helsinki',pl:'Helsinki'},s:{en:'Finland',pl:'Finlandia'},lat:60.1699,lon:24.9384}];
const cityId=c=>`${(+c.lat).toFixed(2)}|${(+c.lon).toFixed(2)}`;
const presets=()=>PRESETS.map(p=>({name:p.n[lang],sub:p.s[lang],lat:p.lat,lon:p.lon}));
const sevIc=(s,z)=>ic(SEV[s].ic,z);
const streetOf=r=>r.street||t(r.mine?'unnamedSpot':'unnamed');

/* geo helpers */
const R=6371000,rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
function dist(a,b){const dl=rad(b[1]-a[1]),dn=rad(b[0]-a[0]);const h=Math.sin(dl/2)**2+Math.cos(rad(a[1]))*Math.cos(rad(b[1]))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
function bearing(a,b){const y=Math.sin(rad(b[0]-a[0]))*Math.cos(rad(b[1]));const x=Math.cos(rad(a[1]))*Math.sin(rad(b[1]))-Math.sin(rad(a[1]))*Math.cos(rad(b[1]))*Math.cos(rad(b[0]-a[0]));return (deg(Math.atan2(y,x))+360)%360}
const len=c=>c.reduce((s,p,i)=>i?s+dist(c[i-1],p):0,0);
function mid(c){const L=len(c);if(c.length<2||!L)return c[0];let h=L/2;for(let i=1;i<c.length;i++){const d=dist(c[i-1],c[i]);if(h<=d){const k=h/d,a=c[i-1],b=c[i];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}h-=d}return c[c.length-1]}
function clip(coords,maxM){const out=[coords[0]];let tot=0;for(let i=1;i<coords.length;i++){const d=dist(coords[i-1],coords[i]);if(tot+d>=maxM){const k=(maxM-tot)/d;const a=coords[i-1],b=coords[i];out.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]);return out}tot+=d;out.push(coords[i])}return out}
const meters=c=>Math.max(10,Math.round(len(c)/10)*10);
const fmtD=m=>m<1000?`${Math.round(m/10)*10||10} m`:`${(m/1000).toFixed(1)} km`;
function ago(ts){const s=(Date.now()-ts)/1000;if(s<60)return t('now');if(s<3600)return t('min',{n:Math.round(s/60)});if(s<86400)return t('hr',{n:Math.round(s/3600)});const d=Math.round(s/86400);return d===1?t('day1'):t('days',{n:d})}
const loc=()=>lang==='pl'?'pl-PL':'en-GB';
/* times are the city's own, like the title card and the forecast */
const clock=ts=>{const z=wx&&!wx.sample;return new Date(ts+(z?wx.off*1000:0)).toLocaleString(loc(),{weekday:'short',hour:'2-digit',minute:'2-digit',...(z?{timeZone:'UTC'}:{})})};
const compass=b=>t('comp')[Math.round(b/45)%8];
function rng(seed){let h=2166136261;for(const ch of String(seed))h=Math.imul(h^ch.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let x=h;x=Math.imul(x^x>>>15,x|1);x^=x+Math.imul(x^x>>>7,x|61);return((x^x>>>14)>>>0)/4294967296}}
const uid=()=>Math.random().toString(36).slice(2,10);

/* photos live in IndexedDB, so they don't fill up localStorage */
const mem={};
const idb=(()=>{let p;const open=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('vice',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
  const tx=(m,f)=>open().then(db=>new Promise((res,rej)=>{const x=db.transaction('photos',m);const q=f(x.objectStore('photos'));x.oncomplete=()=>res(q&&q.result);x.onerror=()=>rej(x.error)}));
  return{get:k=>mem[k]?Promise.resolve(mem[k]):tx('readonly',s=>s.get(k)).catch(()=>null),put:(k,v)=>{mem[k]=v;return tx('readwrite',s=>s.put(v,k)).then(()=>true,()=>{delete mem[k];return false})},del:k=>{delete mem[k];return tx('readwrite',s=>s.delete(k)).catch(()=>{})},clear:()=>tx('readwrite',s=>s.clear()).catch(()=>{})}})();
function shrink(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1100/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.74))};im.onerror=()=>{URL.revokeObjectURL(u);rej()};im.src=u})}

/* ---------- state ---------- */
let mode='preview',view=null,city=store.get('city',null),reports=[],me=null,wx=null,online=navigator.onLine;
let loaded=false;
let ui={tab:'active',screen:'list',sel:null,draft:null,party:null,depth:0};
function toast(text,act,fn){const el=$('#toast');el.innerHTML=`<span>${esc(text)}</span>`+(act?`<button>${esc(act)}</button>`:'');el.classList.toggle('act',!!act);
  if(act)el.querySelector('button').onclick=()=>{clearTimeout(toast.t);pop(el,false,-8);fn()};if(el._on)anim(el,{opacity:[.4,1]},{duration:.16});else pop(el,true,-10);clearTimeout(toast.t);toast.t=setTimeout(()=>pop(el,false,-8),act?10000:2600)}
/* reports used to be filed under the city's translated name, so switching language hid them: refile by place */
{const L=localStorage,old=[];try{for(let i=0;i<L.length;i++)if(/^vice:r:.+\|.+\|/.test(L.key(i)))old.push(L.key(i))}catch(e){}
  for(const k of old){const id='r:'+k.split('|').slice(-2).join('|'),a=store.get(id,null),b=store.get(k.slice(5),null),bl=Array.isArray(b)?b:b?.list||[],have=a?.list||[],ids=new Set(have.map(x=>x.id)),add=bl.filter(x=>!ids.has(x.id)&&(x.mine||!have.length));
    if(store.set(id,{at:a?.at||b?.at||Date.now(),list:[...add,...have]}))try{L.removeItem(k)}catch(e){}}
  if(city)city.id=cityId(city)}
/* change a report only if the change can be stored */
const commit=(r,fn)=>{const was=JSON.stringify(r);fn();if(save())return true;for(const k in r)delete r[k];Object.assign(r,JSON.parse(was));toast(t('saveFail'));return false};
const slot=()=>'r:'+(mode==='live'?'':'preview:')+city.id;
const save=()=>!city||store.set(slot(),{at:Date.now(),list:reports});
let flying=false;
const refPt=()=>me||(!flying&&view?.center())||[city.lon,city.lat];

/* ---------- pin artwork (shared by both maps) ---------- */
const pinCol=k=>k==='done'?'#8a8a8a':SEV[k]?.c||'#fdfdfd';
const pinIcon=k=>k==='done'?'tick':SEV[k]?.ic||k;
function pinSVG(k,glow){return `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="88" viewBox="-3 -3 30 37"><path d="M12 30C12 30 2.5 19.6 2.5 11.8a9.5 9.5 0 0 1 19 0C21.5 19.6 12 30 12 30Z" fill="${pinCol(k)}" stroke="#0d0d0d" stroke-width="1.4"/><svg x="5.6" y="5.2" width="12.8" height="12.8" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[pinIcon(k)]}</svg></svg>`}

/* ---------- schematic map (preview fallback) ---------- */
const NAMES=['Aleja Neonowa','Mroźna','Lodowa','Szronowa','Zimowa','Śnieżna','Polarna','Kryształowa','Północna','Grudniowa','Sopel','Mglista','Gwiezdna','Księżycowa','Nocna','Wiatrowa','Chłodna','Szklana','Srebrna','Błękitna'];
function schemView(){
  const host=$('#map');host.innerHTML='<svg id="sv" role="region" tabindex="0" xmlns="http://www.w3.org/2000/svg"><g id="base"></g><g id="way"></g><g id="ice"></g><g id="draft"></g><g id="meg"></g></svg>';
  const svg=$('#sv');let c=[city.lon,city.lat],s=0.75,streets=[],river=[],sel=null,tapFn=null,selFn=null,moveFn=null,list=[],draft=null,hand=[];
  const kx=()=>111320*Math.cos(rad(c[1])),ky=111320;
  const W=()=>host.clientWidth,H=()=>host.clientHeight;
  const P=p=>[W()/2+(p[0]-c[0])*kx()*s,H()/2-(p[1]-c[1])*ky*s];
  const U=(x,y)=>[c[0]+(x-W()/2)/(kx()*s),c[1]-(y-H()/2)/(ky*s)];
  const path=pts=>pts.map((p,i)=>{const q=P(p);return(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)}).join('');
  function build(){
    const r=rng(city.id),o=[city.lon,city.lat],dx=1/(111320*Math.cos(rad(o[1]))),dy=1/111320;
    streets=[];let ni=0;const N=()=>NAMES[(ni++)%NAMES.length];
    for(let i=-7;i<=7;i++){const pts=[];const y0=i*120+(r()-.5)*40;for(let j=-9;j<=9;j++)pts.push([o[0]+(j*130)*dx,o[1]+(y0+(r()-.5)*24+j*i*1.2)*dy]);streets.push({name:N(),cls:i%3?'minor':'primary',coords:pts})}
    for(let j=-8;j<=8;j++){const pts=[];const x0=j*130+(r()-.5)*50;for(let i=-8;i<=8;i++)pts.push([o[0]+(x0+(r()-.5)*24+i*j*1.5)*dx,o[1]+(i*120)*dy]);streets.push({name:N(),cls:j%4?'minor':'secondary',coords:pts})}
    streets.push({name:'Aleja Szronu',cls:'primary',coords:[[o[0]-1100*dx,o[1]-900*dy],[o[0]+1100*dx,o[1]+900*dy]]});
    river=[];for(let k=-12;k<=12;k++)river.push([o[0]+k*110*dx,o[1]+(Math.sin(k/3)*160+380)*dy]);
  }
  function draw(){
    const w=m=>Math.max(1,m*s);
    let b=`<rect width="100%" height="100%" fill="#0d0d0d"/><path d="${path(river)}" stroke="#16273d" stroke-width="${w(60)}" fill="none" stroke-linecap="round"/>`;
    for(const st of streets)b+=`<path d="${path(st.coords)}" stroke="${st.cls==='minor'?'#222226':'#303036'}" stroke-width="${w(st.cls==='minor'?12:22)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    if(s>.55)for(const st of streets.filter((_,i)=>i%2===0)){const q=P(st.coords[Math.floor(st.coords.length/2)]);b+=`<text x="${q[0].toFixed(0)}" y="${q[1].toFixed(0)}" fill="#fdfdfd66" font-size="12" font-family="Gemunu Libre, sans-serif" text-anchor="middle" style="text-transform:uppercase;letter-spacing:.06em">${esc(st.name)}</text>`}
    $('#base').innerHTML=b;drawWay();drawIce();drawDraft();drawMe();
  }
  let trail=null;
  function drawWay(){const w=(c,col,n,o=1)=>c&&c.length>1?`<path d="${path(c)}" stroke="${col}" stroke-opacity="${o}" stroke-width="${n}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:'',T=trail;if(!T)return $('#way').innerHTML='';const e=P(T.to);
    $('#way').innerHTML=w(T.alt,'#8a8a8a',3)+w(T.main,'#0d0d0d',9)+w(T.main,'#fdfdfd',5)+T.icy.map(c=>w(c,'#eb96e1',5)).join('')+`<circle cx="${e[0]}" cy="${e[1]}" r="9" fill="#fdfdfd" stroke="#0d0d0d" stroke-width="3"/>`}
  function drawIce(){
    const pins=s<.6;
    $('#ice').innerHTML=list.map(r=>{const d=path(r.coords),done=r.status==='treated',col=done?'#fdfdfd':SEV[r.sev].c,on=r.id===sel;
      let out=done?`<path data-id="${r.id}" d="${d}" stroke="${col}" stroke-opacity=".45" stroke-width="4" stroke-dasharray="2 7" fill="none" stroke-linecap="round"/>`
      :`<path d="${d}" stroke="${col}" stroke-opacity="${on?.6:.35}" stroke-width="${on?26:16}" fill="none" stroke-linecap="round" style="filter:blur(5px)"/><path data-id="${r.id}" d="${d}" stroke="${col}" stroke-width="${SEV[r.sev].w}" fill="none" stroke-linecap="round"/>`;
      out+=`<path data-id="${r.id}" d="${d}" stroke="transparent" stroke-width="30" fill="none"/>`;
      if(pins||on){const q=P(mid(r.coords));out+=`<g data-id="${r.id}" transform="translate(${(q[0]-18).toFixed(1)},${(q[1]-44).toFixed(1)}) scale(.5)" style="cursor:pointer">${pinSVG(done?'done':r.sev)}</g>`}
      return out}).join('');
  }
  function drawDraft(){if(!draft){$('#draft').innerHTML='';return}
    const n=draft.length;$('#draft').innerHTML=(n>1?`<path d="${path(draft)}" stroke="#eb96e1" stroke-width="5" stroke-dasharray="6 6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:'')+hand.map((p,i)=>{const q=P(p),role=i===0?'s':i===hand.length-1?'e':'m';
      return role==='s'?`<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#0d0d0d" stroke="#eb96e1" stroke-width="4"/>`:role==='e'?`<circle cx="${q[0]}" cy="${q[1]}" r="10" fill="#eb96e1" stroke="#0d0d0d" stroke-width="3"/><circle cx="${q[0]}" cy="${q[1]}" r="3" fill="#0d0d0d"/>`:`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="#eb96e1" stroke="#0d0d0d" stroke-width="2"/>`}).join('')}
  function drawMe(){$('#meg').innerHTML=me?(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#70abfe" stroke="#0d0d0d" stroke-width="3"/>`)(P(me)):''}
  let down=null,moved=0;
  svg.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY,c.slice()];moved=0;svg.setPointerCapture(e.pointerId)});
  svg.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down[0],dy=e.clientY-down[1];moved=Math.max(moved,Math.hypot(dx,dy));if(moved>6){c=[down[2][0]-dx/(kx()*s),down[2][1]+dy/(ky*s)];draw()}});
  svg.addEventListener('pointerup',e=>{if(!down)return;const was=moved;down=null;if(was>6)return moveFn&&moveFn();const r=svg.getBoundingClientRect();const pt=U(e.clientX-r.left,e.clientY-r.top);if(tapFn)return tapFn(pt);const hit=e.target.closest&&e.target.closest('[data-id]');if(hit&&selFn)selFn(hit.dataset.id)});
  svg.addEventListener('wheel',e=>{e.preventDefault();s=Math.min(3,Math.max(.25,s*(e.deltaY<0?1.15:.87)));draw()},{passive:false});
  addEventListener('resize',draw);
  build();draw();
  return{
    ready:cb=>cb(),styled:cb=>cb(),onMove(f){moveFn=f},peek(id){sel=id;drawIce()},prep(){s=reduce?.75:.3;draw()},ways:()=>streets.map(x=>x.coords),px2m:()=>1/s,
    setReports(l){list=l;drawIce()},select(id){sel=id;drawIce()},onTap(f){tapFn=f},onSelect(f){selFn=f},
    at:P,put(p,[x,y]){c=[p[0]-(x-W()/2)/(kx()*s),p[1]+(y-H()/2)/(ky*s)];draw()},center:()=>c.slice(),fly(p){c=p.slice();draw()},zoom(d){s=Math.min(3,Math.max(.25,s*(d>0?1.4:.7)));draw()},
    setCity(){c=[city.lon,city.lat];build();draw()},intro(){s=.3;draw();const t0=performance.now(),go=n=>{const k=Math.min(1,(n-t0)/1600);s=.3+.45*(1-Math.pow(1-k,3));draw();if(k<1)requestAnimationFrame(go)};if(reduce){s=.75;draw()}else requestAnimationFrame(go)},
    streets:()=>streets,
    tone(m){for(const k of['#ice','#base'])$(k).style.opacity=m==='clear'?1:m==='title'?.4:k==='#ice'?.35:1},aim:()=>[W()/2,H()/2],nudge(x,y){c=[c[0]+x*90/(kx()*s),c[1]-y*90/(ky*s)];draw();moveFn&&moveFn()},
    nearest(p){let best=null,bd=1e9;for(const st of streets)for(const q of st.coords){const d=dist(p,q);if(d<bd){bd=d;best=st}}return best},
    setDraft(d,h){draft=d;hand=h||[];drawDraft()},setMe(){drawMe()},
    fit(coords){c=mid(coords);if(s<.75)s=.75;draw()},
    setRoute(r){trail=r;drawWay()},frame(cs){const la=cs.map(p=>p[1]),lo=cs.map(p=>p[0]),b=phone()?peek:0;c=[(Math.min(...lo)+Math.max(...lo))/2,(Math.min(...la)+Math.max(...la))/2];
      s=Math.min(1.6,(W()-60)/((Math.max(...lo)-Math.min(...lo))*kx()||1),(H()-b-190)/((Math.max(...la)-Math.min(...la))*ky||1));c=[c[0]-(phone()?0:207)/(kx()*s),c[1]-(b/2-60)/(ky*s)];draw()}
  };
}

/* ---------- real map (MapLibre + OpenFreeMap) ---------- */
const SEL=['number',['feature-state','k'],0],GLOW_W=on=>['+',18,['*',SEL,on-18]];
const GLOW_O=on=>['interpolate',['linear'],['zoom'],13,0,14,['+',['*',.42,['get','f'],['-',1,SEL]],['*',SEL,on]]];
/* how much a report can still be trusted, 1 fresh to .3 stale; every confirmation buys it time */
const fresh=r=>{const last=r.tl.reduce((a,e)=>['reported','reportedYou','confirmed','iced'].includes(e.w)?Math.max(a,e.t):a,r.created);return Math.max(.3,1-(Date.now()-last)/3600000/(16+r.confirms*4)*.7)};
/* dark fracture lines laid over the "ice rink" stretches */
function fracture(){const W=256,H=32,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),r=rng('fracture');g.strokeStyle='#0d0d0d';g.lineCap='round';
  for(let i=0;i<7;i++){let x=i*W/7+(r()-.3)*30,y=r()<.5?0:H;const d=y?-1:1;g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++){x+=(r()-.35)*13;y+=d*H/5;g.lineTo(x,y);if(k===2){g.moveTo(x,y);g.lineTo(x+(r()-.5)*26,y-d*8);g.moveTo(x,y)}}g.stroke()}
  return{width:W,height:H,data:g.getImageData(0,0,W,H).data}}
const pad=()=>phone()?{bottom:Math.min(peek,innerHeight*.5),top:0,left:0,right:0}:{left:414,top:0,right:0,bottom:0};
function mlView(){
  const own=new Set(['0-255','256-511','512-767','8192-8447','8448-8703']);
  const map=new maplibregl.Map({container:'map',style:viceStyle(BASE),center:[city.lon,city.lat],zoom:15,attributionControl:false,pitchWithRotate:false,dragRotate:false,fadeDuration:180,
    /* street names use Gemunu Libre; scripts it lacks fall back to Noto Sans from the tile host */
    transformRequest(url,type){if(type==='Glyphs'){const k=url.match(/glyphs\/(\d+-\d+)/);if(k&&!own.has(k[1]))return{url:`https://tiles.openfreemap.org/fonts/Noto%20Sans%20Regular/${k[1]}.pbf`}}return{url}}});
  map.addControl(new maplibregl.AttributionControl({compact:true}),'bottom-left');
  map.touchZoomRotate.disableRotation();map.touchPitch?.disable();map.keyboard.disableRotation?.();
  let tapFn=null,selFn=null,moveFn=null,sel=null,hov=null,list=[],ready=false,styled=false,q=[],sq=[],meMk=null;
  map.on('style.load',()=>{for(const k of['snow','cracks'])if(!map.hasImage(k))map.addImage(k,viceTexture(k,rng(k)),{pixelRatio:2});styled=true;sq.splice(0).forEach(f=>f())});
  map.on('moveend',()=>moveFn&&moveFn());map.setPadding(pad());addEventListener('resize',()=>map.setPadding(pad()));
  /* iOS can hand the page a passing, much smaller size (coming back from the background, restoring the GL
     context). MapLibre sizes its canvas from that and then never hears about it again, because the box around
     the map did not change. So the canvas is watched too, and always brought back to the size of its box. */
  const cv=map.getCanvas(),box=map.getContainer();
  const fill=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h||Math.abs(cv.clientWidth-w)<=1&&Math.abs(cv.clientHeight-h)<=1)return;map.resize();map.redraw()};
  const ro=new ResizeObserver(fill);ro.observe(cv);ro.observe(box);
  for(const e of['resize','pageshow','focus'])addEventListener(e,fill);document.addEventListener('visibilitychange',fill);map.on('webglcontextrestored',fill);
  setTimeout(()=>$('.maplibregl-compact-show')?.classList.remove('maplibregl-compact-show'),9000);
  const lines=()=>({type:'FeatureCollection',features:list.map(r=>({type:'Feature',properties:{id:r.id,c:r.status==='treated'?'#fdfdfd':SEV[r.sev].c,w:SEV[r.sev].w,f:fresh(r),v:r.sev,t:r.status==='treated'?1:0},geometry:{type:'LineString',coordinates:r.coords}}))});
  const pins=()=>({type:'FeatureCollection',features:list.map(r=>({type:'Feature',properties:{id:r.id,img:'pin-'+(r.status==='treated'?'done':r.sev),b:r.status==='treated'?.74:1,o:r.status==='treated'?0:r.sev+(r.mine?3:0)},geometry:{type:'Point',coordinates:mid(r.coords)}}))});
  /* the chosen report swells and settles back over a few frames; only its own pin is redrawn */
  const base={},amt=new Map();let raf=0;
  const lift=()=>({type:'FeatureCollection',features:list.filter(r=>amt.get(r.id)>.01).map(r=>({type:'Feature',properties:{id:r.id,k:amt.get(r.id),img:'pin-'+(r.status==='treated'?'done':r.sev),b:r.status==='treated'?.74:1},geometry:{type:'Point',coordinates:mid(r.coords)}}))});
  function ease(){if(!ready)return;cancelAnimationFrame(raf);let last=performance.now();for(const id of[sel,hov])if(id&&!amt.has(id))amt.set(id,0);
    const f=n=>{const c=reduce?1:1-Math.exp(-(n-last)/70);last=n;let busy=false;for(const[id,v]of amt){const to=id===sel||id===hov?1:0;let x=v+(to-v)*c;if(Math.abs(to-x)<.02)x=to;else busy=true;map.setFeatureState({source:'ice',id},{k:x});if(!x&&!to)amt.delete(id);else amt.set(id,x)}map.getSource('lift').setData(lift());if(busy)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
  const loadImg=(name,svgTxt)=>new Promise(res=>{const im=new Image();im.onload=()=>{try{if(!map.hasImage(name))map.addImage(name,im,{pixelRatio:2})}catch(e){}res()};im.onerror=res;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgTxt)});
  map.on('load',async()=>{
    await Promise.all(['1','2','3','done'].map(k=>loadImg('pin-'+k,pinSVG(k))));
    map.addSource('ice',{type:'geojson',promoteId:'id',data:lines()});map.addSource('lift',{type:'geojson',data:lift()});
    map.addSource('pins',{type:'geojson',data:pins(),cluster:true,clusterMaxZoom:13,clusterRadius:46});
    map.addSource('draft',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
    if(!map.hasImage('fracture'))map.addImage('fracture',fracture(),{pixelRatio:2});
    /* the walk is plain white light: pink and blue stay reserved for ice. It lies under the reports, so ice on it still shows */
    for(const k of['way','way-alt','way-icy','way-ends'])map.addSource(k,{type:'geojson',data:{type:'FeatureCollection',features:[]}});
    const ww=k=>['interpolate',['exponential',1.6],['zoom'],12,3.2*k,15,5*k,18,11*k],wl={'line-cap':'round','line-join':'round'};
    map.addLayer({id:'way-alt',type:'line',source:'way-alt',layout:wl,paint:{'line-color':'#8a8a8a','line-width':ww(.6)}});
    map.addLayer({id:'way-case',type:'line',source:'way',layout:wl,paint:{'line-color':'#0d0d0d','line-width':ww(1.9)}});
    map.addLayer({id:'way-tail',type:'line',source:'way-ends',filter:['==',['geometry-type'],'LineString'],layout:{'line-cap':'round'},paint:{'line-color':'#fdfdfd','line-width':3,'line-dasharray':[.1,2.2]}});
    map.addLayer({id:'way',type:'line',source:'way',layout:wl,paint:{'line-color':'#fdfdfd','line-width':ww(1)}});
    map.addLayer({id:'way-icy',type:'line',source:'way-icy',layout:wl,paint:{'line-color':'#eb96e1','line-width':ww(1)}});
    map.addLayer({id:'way-start',type:'circle',source:'way-ends',filter:['==',['get','r'],'s'],paint:{'circle-radius':7,'circle-color':'#0d0d0d','circle-stroke-color':'#fdfdfd','circle-stroke-width':3.5}});
    /* light falls off with age: a fresh report burns, an unconfirmed one from yesterday barely glows */
    const show14=['interpolate',['linear'],['zoom'],13,0,14,1],zw=(a,b)=>['interpolate',['exponential',1.6],['zoom'],14,['*',['get','w'],a],18,['*',['get','w'],b]];
    map.addLayer({id:'ice-glow',type:'line',source:'ice',minzoom:13,filter:['==',['get','t'],0],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['get','c'],'line-width':GLOW_W(30),'line-blur':11,'line-opacity':GLOW_O(.62)}});
    map.addLayer({id:'ice-core',type:'line',source:'ice',minzoom:13,filter:['==',['get','t'],0],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['get','c'],'line-width':zw(.8,2.2),'line-opacity':show14}});
    map.addLayer({id:'ice-crack',type:'line',source:'ice',minzoom:14.5,filter:['all',['==',['get','t'],0],['==',['get','v'],3]],layout:{'line-join':'round'},paint:{'line-pattern':'fracture','line-width':zw(.8,2.2),'line-opacity':['interpolate',['linear'],['zoom'],14.5,0,15.2,1]}});
    map.addLayer({id:'ice-done',type:'line',source:'ice',minzoom:13,filter:['==',['get','t'],1],layout:{'line-cap':'round'},paint:{'line-color':'#fdfdfd','line-opacity':['interpolate',['linear'],['zoom'],13,0,14,.45],'line-width':3,'line-dasharray':[.5,2.4]}});
    map.addLayer({id:'cl',type:'circle',source:'pins',filter:['has','point_count'],paint:{'circle-color':'#181818','circle-radius':['step',['get','point_count'],18,6,22,15,27],'circle-stroke-color':'#eb96e1','circle-stroke-width':1.5,'circle-blur':0}});
    map.addLayer({id:'cl-n',type:'symbol',source:'pins',filter:['has','point_count'],layout:{'text-field':['get','point_count_abbreviated'],'text-font':['Gemunu Libre'],'text-size':17,'text-allow-overlap':true},paint:{'text-color':'#fdfdfd'}});
    map.addLayer({id:'pin',type:'symbol',source:'pins',filter:['!',['has','point_count']],layout:{'icon-image':['get','img'],'icon-anchor':'bottom','icon-allow-overlap':true,'icon-size':['get','b'],'symbol-sort-key':['get','o']}});
    map.addLayer({id:'pin-on',type:'symbol',source:'lift',layout:{'icon-image':['get','img'],'icon-anchor':'bottom','icon-allow-overlap':true,'icon-ignore-placement':true,'icon-size':['+',['get','b'],['*',.2,['get','k']]]}});
    map.addLayer({id:'way-to',type:'symbol',source:'way-ends',filter:['==',['get','r'],'e'],layout:{'icon-image':['get','img'],'icon-anchor':'bottom','icon-allow-overlap':true,'icon-ignore-placement':true,'icon-size':1.15}});
    map.addLayer({id:'draft-l',type:'line',source:'draft',filter:['==',['geometry-type'],'LineString'],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#eb96e1','line-width':5,'line-dasharray':[1.2,1.2]}});
    map.addLayer({id:'draft-p',type:'circle',source:'draft',filter:['==',['geometry-type'],'Point'],paint:{'circle-radius':['match',['get','r'],'m',5,'e',10,9],'circle-color':['match',['get','r'],'s','#0d0d0d','#eb96e1'],'circle-stroke-color':['match',['get','r'],'s','#eb96e1','#0d0d0d'],'circle-stroke-width':['match',['get','r'],'s',4,'m',2,3]}});
    map.addLayer({id:'draft-c',type:'circle',source:'draft',filter:['all',['==',['geometry-type'],'Point'],['==',['get','r'],'e']],paint:{'circle-radius':3,'circle-color':'#0d0d0d'}});
    ready=true;q.splice(0).forEach(f=>f());ease();
  });
  map.on('click',async e=>{
    if(tapFn)return tapFn([e.lngLat.lng,e.lngLat.lat]);
    const p=e.point,box=[[p.x-14,p.y-14],[p.x+14,p.y+14]];
    const cl=map.queryRenderedFeatures(box,{layers:['cl']});
    if(cl.length){try{const z=await map.getSource('pins').getClusterExpansionZoom(cl[0].properties.cluster_id);map.easeTo({center:cl[0].geometry.coordinates,zoom:z+.3,duration:reduce?0:600})}catch(err){}return}
    const f=map.queryRenderedFeatures(box,{layers:['pin-on','pin','ice-core','ice-glow','ice-done']});
    if(f.length&&selFn)selFn(f[0].properties.id);
  });
  map.on('mouseenter','pin',()=>map.getCanvas().style.cursor='pointer');map.on('mouseleave','pin',()=>map.getCanvas().style.cursor=tapFn?'crosshair':'');
  const upd=()=>{if(!ready)return;map.getSource('ice').setData(lines());map.getSource('pins').setData(pins());map.getSource('lift').setData(lift())};
  const geo=(type,c,properties={})=>({type:'Feature',properties,geometry:{type,coordinates:c}}),put=(k,f)=>map.getSource(k).setData({type:'FeatureCollection',features:f});
  /* the line walks itself from the door you leave to the door you want */
  let walkRaf=0;
  async function setRoute(r){if(!ready)return;cancelAnimationFrame(walkRaf);const run=setRoute.n=(setRoute.n||0)+1;if(!r)return['way','way-alt','way-icy','way-ends'].forEach(k=>put(k,[]));
    const img='pin-'+r.icon;if(!map.hasImage(img))await loadImg(img,pinSVG(r.icon));if(run!==setRoute.n)return;
    const c=r.main,ends=[...(r.me?[]:[geo('Point',r.from,{r:'s'})]),...[[r.from,c[0]],[c[c.length-1],r.to]].filter(l=>dist(...l)>6).map(l=>geo('LineString',l))],pin=geo('Point',r.to,{r:'e',img});
    put('way-ends',[...ends,pin]);const all=()=>{put('way',[geo('LineString',c)]);put('way-icy',r.icy.map(x=>geo('LineString',x)));put('way-alt',r.alt?[geo('LineString',r.alt)]:[])};
    if(reduce||!r.play)return all();put('way-icy',[]);put('way-alt',[]);const L=len(c),t0=performance.now()+(r.wait||0),T=Math.min(1100,520+L*.25);
    const f=n=>{const k=Math.max(0,Math.min(1,(n-t0)/T)),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;if(k>=1)return all();put('way',e>0?[geo('LineString',clip(c,Math.max(1,L*e)))]:[]);walkRaf=requestAnimationFrame(f)};walkRaf=requestAnimationFrame(f)}
  function pulse(){if(reduce||!ready)return;const t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/750),e=1-Math.pow(1-k,3);try{map.setPaintProperty('ice-glow','line-width',GLOW_W(52-22*e));map.setPaintProperty('ice-glow','line-opacity',GLOW_O(.95-.33*e))}catch(x){}if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
  return{
    ready:cb=>ready?cb():q.push(cb),styled:cb=>styled?cb():sq.push(cb),onMove(f){moveFn=f},
    peek(id){if(hov!==id){hov=id;ease()}},
    setReports(l){list=l;upd()},select(id){const ch=id&&id!==sel;if(sel!==id){sel=id;ease()}if(ch)pulse()},onTap(f){tapFn=f;map.getCanvas().style.cursor=f?'crosshair':''},onSelect(f){selFn=f},
    at(p){const q=map.project(p);return[q.x,q.y]},center(){const c=map.getCenter();return[c.lng,c.lat]},fly(p){map.flyTo({center:p,zoom:Math.max(map.getZoom(),15.5),speed:1.4})},
    zoom(d){map.zoomTo(map.getZoom()+(d>0?1:-1))},
    setCity(){map.jumpTo({center:[city.lon,city.lat],zoom:15,pitch:0,bearing:0})},
    /* wait high up over the city, then come down into the streets */
    prep(){map.stop();if(!reduce)map.jumpTo({center:[city.lon-.014,city.lat-.009],zoom:12.4,pitch:58,bearing:-28});else this.setCity()},
    intro(){if(reduce)return;const b3='building-3d';try{map.setPaintProperty(b3,'fill-extrusion-opacity',.92);map.setLayoutProperty(b3,'visibility','visible')}catch(e){}
      const land=()=>{const p=map.getPitch();try{map.setPaintProperty(b3,'fill-extrusion-opacity',Math.min(.92,p/14))}catch(e){}};map.on('pitch',land);
      const end=()=>{map.off('pitch',land);try{map.setLayoutProperty(b3,'visibility','none')}catch(e){}};
      map.flyTo({center:[city.lon,city.lat],zoom:15,pitch:0,bearing:0,duration:3200,curve:1.1,essential:true,easing:k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2});map.once('moveend',end)},
    /* tiles that failed offline are not asked for again until the source is reset */
    /* 'title': the city name has the map to itself. 'draw': only the line being drawn is at full strength */
    tone(m){if(!ready)return;const set=(id,p,v)=>{try{map.setPaintProperty(id,p,v)}catch(e){}},dim=m==='clear'?1:m==='title'?.1:.35;
      for(const l of map.getStyle().layers)if(l.type==='symbol'&&l.source==='openmaptiles'){base[l.id]??=l.paint?.['text-opacity']??1;set(l.id,'text-opacity',m==='title'?.06:base[l.id])}
      for(const k of['pin','pin-on'])set(k,'icon-opacity',dim);set('cl','circle-opacity',dim);set('cl','circle-stroke-opacity',dim);set('cl-n','text-opacity',dim);
      const z=v=>['interpolate',['linear'],['zoom'],13,0,14,v],d=m==='draw'?.35:m==='title'?.22:1;set('ice-core','line-opacity',z(d));set('ice-glow','line-opacity',m!=='clear'?0:GLOW_O(.62));set('ice-crack','line-opacity',m!=='clear'?.15:['interpolate',['linear'],['zoom'],14.5,0,15.2,1])},
    put(p,[x,y]){const a=this.aim();map.easeTo({center:p,offset:[x-a[0],y-a[1]],duration:reduce?0:750,essential:true})},
    nudge(){},aim(){const q=map.project(map.getCenter());return[q.x,q.y]},
    retry(){const s=map.getSource('openmaptiles');s?.setUrl(s.url)},
    whenIdle(cb){map.loaded()&&!map.isMoving()?cb():map.once('idle',cb)},
    streets(){
            const out=[];
      const push=(f,c)=>{if(c.length>1)out.push({name:f.properties.name||f.properties['name:latin']||'',cls:f.properties.class||'minor',coords:c})};
      const geo=f=>{const g=f.geometry;return g.type==='LineString'?[g.coordinates]:g.type==='MultiLineString'?g.coordinates:[]};
      for(const f of map.querySourceFeatures('openmaptiles',{sourceLayer:'transportation_name'}))geo(f).forEach(c=>push(f,c));
      if(out.length<6)for(const f of map.queryRenderedFeatures({layers:['road-small','road-mid','road-main','walk']}))geo(f).forEach(c=>push(f,c));
      const b=map.getBounds();return out.filter(s=>s.coords.some(p=>b.contains(p)));
    },
    nearest(p){let best=null,bd=1e9;for(const st of this.streets())for(const q of st.coords){const d=dist(p,q);if(d<bd){bd=d;best=st}}return bd<80?best:null},
    /* every mapped way around a box, as plain coordinate lists */
    ways(b){const out=[];for(const f of map.querySourceFeatures('openmaptiles',{sourceLayer:'transportation'})){const c=f.properties.class;if(/rail|transit|ferry|motorway|pier/.test(c))continue;const g=f.geometry;for(const l of g.type==='LineString'?[g.coordinates]:g.type==='MultiLineString'?g.coordinates:[])if(l.some(p=>p[0]>b[0]&&p[0]<b[2]&&p[1]>b[1]&&p[1]<b[3])){l.foot=c==='path';out.push(l)}}return out},
    px2m:()=>40075016*Math.cos(rad(map.getCenter().lat))/(512*Math.pow(2,map.getZoom())),
    setDraft(d,h){if(!ready)return;const n=(d||[]).length;const feats=(h||[]).map((p,i)=>({type:'Feature',properties:{r:i===0?'s':i===h.length-1?'e':'m'},geometry:{type:'Point',coordinates:p}}));if(n>1)feats.unshift({type:'Feature',properties:{},geometry:{type:'LineString',coordinates:d}});map.getSource('draft').setData({type:'FeatureCollection',features:feats})},
    setMe(){if(!me)return meMk?.remove();if(!meMk){const el=document.createElement('div');el.className='me';meMk=new maplibregl.Marker({element:el});el.setAttribute('role','img');el.setAttribute('aria-label',t('here2'))}meMk.setLngLat(me).addTo(map)},
    setRoute(r){ready?setRoute(r):q.push(()=>setRoute(r))},
    frame(cs){map.setPadding(pad());const b=new maplibregl.LngLatBounds();cs.forEach(p=>b.extend(p));map.fitBounds(b,{padding:phone()?{top:178,bottom:26,left:34,right:88}:{top:120,bottom:60,left:60,right:90},maxZoom:17,duration:reduce?0:900,essential:true})},
    fit(coords){map.flyTo({center:mid(coords),zoom:Math.max(map.getZoom(),16),speed:1.4,padding:pad()})}
  };
}

/* ---------- drawn paths follow the pavement ---------- */
const near=(p,a,b)=>{const kx=Math.cos(rad(p[1])),ax=(a[0]-p[0])*kx,ay=a[1]-p[1],dx=(b[0]-a[0])*kx,dy=b[1]-a[1],L=dx*dx+dy*dy,k=L?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/L)):0;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
const boxAround=(pts,m)=>{const la=pts.map(p=>p[1]),lo=pts.map(p=>p[0]),dy=m/111320,dx=dy/Math.cos(rad(la[0]));return[Math.min(...lo)-dx,Math.min(...la)-dy,Math.max(...lo)+dx,Math.max(...la)+dy]};
/* pull a tap onto the closest way if it is within a fingertip of one */
function snap(p){let best=p,bd=Math.min(22,view.px2m()*22);for(const w of view.ways(boxAround([p],120)))for(let i=1;i<w.length;i++){const q=near(p,w[i-1],w[i]),d=dist(p,q);if(d<bd){bd=d;best=q}}return best}
/* shortest walk between two taps along mapped ways. Tile geometry has no junction nodes, so junctions are
   found here: where two ways cross, and where one ends within a few metres of another. */
function route(a,b){
  const direct=dist(a,b),line=[a,b];if(direct<4)return line;
  const kx=111320*Math.cos(rad(a[1])),ky=111320,toM=p=>[(p[0]-a[0])*kx,(p[1]-a[1])*ky],B=boxAround([a,b],Math.max(60,direct*.4)),seg=[];
  for(const w of view.ways(B))for(let i=1;i<w.length;i++){const p=w[i-1],q=w[i];if(Math.max(p[0],q[0])<B[0]||Math.min(p[0],q[0])>B[2]||Math.max(p[1],q[1])<B[1]||Math.min(p[1],q[1])>B[3])continue;const m=toM(p),n=toM(q);if(Math.hypot(m[0]-n[0],m[1]-n[1])>.2)seg.push({m,n,c:w.foot===false?1.45:1,cut:[0,1],end:[i===1,i===w.length-1]})}
  if(seg.length>2600)return line;
  const pt=[],adj=[],grid=new Map(),node=p=>{const gx=Math.round(p[0]),gy=Math.round(p[1]);for(let x=gx-1;x<=gx+1;x++)for(let y=gy-1;y<=gy+1;y++){const n=grid.get(x+','+y);if(n!==undefined&&Math.hypot(pt[n][0]-p[0],pt[n][1]-p[1])<1)return n}pt.push(p);adj.push([]);grid.set(gx+','+gy,pt.length-1);return pt.length-1},
    link=(x,y,c=1)=>{if(x===y)return;const d=c*Math.hypot(pt[x][0]-pt[y][0],pt[x][1]-pt[y][1]);adj[x].push([y,d]);adj[y].push([x,d])},at=(s,k)=>[s.m[0]+(s.n[0]-s.m[0])*k,s.m[1]+(s.n[1]-s.m[1])*k],
    foot=(p,s)=>{const dx=s.n[0]-s.m[0],dy=s.n[1]-s.m[1],k=Math.max(0,Math.min(1,((p[0]-s.m[0])*dx+(p[1]-s.m[1])*dy)/(dx*dx+dy*dy))),q=at(s,k);return[k,Math.hypot(q[0]-p[0],q[1]-p[1]),q]},joins=[];
  seg.sort((x,y)=>Math.min(x.m[0],x.n[0])-Math.min(y.m[0],y.n[0]));
  for(let i=0;i<seg.length;i++){const s=seg[i],R=Math.max(s.m[0],s.n[0])+4,lo=Math.min(s.m[1],s.n[1])-4,hi=Math.max(s.m[1],s.n[1])+4;
    for(let j=i+1;j<seg.length;j++){const u=seg[j];if(Math.min(u.m[0],u.n[0])>R)break;if(Math.max(u.m[1],u.n[1])<lo||Math.min(u.m[1],u.n[1])>hi)continue;
      const ax=s.n[0]-s.m[0],ay=s.n[1]-s.m[1],bx=u.n[0]-u.m[0],by=u.n[1]-u.m[1],D=ax*by-ay*bx,ex=u.m[0]-s.m[0],ey=u.m[1]-s.m[1];
      if(Math.abs(D)>1e-6){const k=(ex*by-ey*bx)/D,l=(ex*ay-ey*ax)/D;if(k>=0&&k<=1&&l>=0&&l<=1){s.cut.push(k);u.cut.push(l);continue}}
      for(const[p,q]of[[s,u],[u,s]])for(const e of[0,1])if(p.end[e]){const f=foot(e?p.n:p.m,q);if(f[1]<4){q.cut.push(f[0]);joins.push([e?p.n:p.m,f[2]])}}}}
  const tie=t=>{const p=toM(t);let best=null;for(const s of seg){const f=foot(p,s);if(!best||f[1]<best.f[1])best={s,f}}if(!best||best.f[1]>30)return-1;best.s.cut.push(best.f[0]);return best.f[2]};
  const pa=tie(a),pb=tie(b);if(pa===-1||pb===-1)return line;
  for(const s of seg){s.cut.sort((x,y)=>x-y);let prev=node(at(s,s.cut[0]));for(const k of s.cut.slice(1)){const n=node(at(s,k));link(prev,n,s.c);prev=n}}
  for(const[p,q]of joins)link(node(p),node(q));
  const S=node(pa),T=node(pb),cost=pt.map(()=>Infinity),from=[],open=new Set([S]),max=direct*2.4+25;cost[S]=0;
  while(open.size){let u=-1;for(const n of open)if(u<0||cost[n]<cost[u])u=n;open.delete(u);if(u===T||cost[u]>max)break;for(const[v,d]of adj[u])if(cost[u]+d<cost[v]){cost[v]=cost[u]+d;from[v]=u;open.add(v)}}
  if(!(cost[T]<=max))return line;
  const out=[];for(let n=T;;n=from[n]){out.push([a[0]+pt[n][0]/kx,a[1]+pt[n][1]/ky]);if(n===S)break}out.reverse();
  out[0]=a;if(out.length<2)return line;out[out.length-1]=b;out.along=true;return out;
}
const draftOf=()=>(ui.taps||[]).flat(),handles=()=>(ui.taps||[]).map(s=>s[s.length-1]);
const paintDraft=()=>{ui.draft=draftOf();view.setDraft(ui.draft,handles())};

/* ---------- sample reports on real (or schematic) streets ---------- */
function partyFor(cls,r){if(/primary|secondary|tertiary|trunk/.test(cls))return r()<.25?'transit':'city';if(/service|path|footway|pedestrian|track/.test(cls))return'property';return r()<.5?'city':'property'}
function makeSamples(){
  const r=rng(city.id+'s'+Date.now()),here=[city.lon,city.lat],near=phone()?560:850,every=view.streets().filter(s=>len(s.coords)>40),close=every.filter(s=>s.coords.some(p=>dist(here,p)<near)),all=close.length>14?close:every;
  const named=all.filter(s=>s.name),pool=named.length>8?named:all;
  const used=new Set(),out=[];
  for(let k=0;k<80&&out.length<10;k++){
    const st=pool[Math.floor(r()*pool.length)];if(!st)break;const key=st.name||k;if(used.has(key))continue;used.add(key);
    const at=st.coords.map((p,i)=>i).filter(i=>i<st.coords.length-1&&(all===every||dist(here,st.coords[i])<near));if(!at.length)continue;const i=at[Math.floor(r()*at.length)];const seg=clip(st.coords.slice(i),40+r()*110);
    const sv=r(),sev=sv<.45?1:sv<.8?2:3,created=Date.now()-Math.round((8+r()*1100)*60000);
    const x=r(),status=x<.2?'treated':x<.45?'notified':'active';
    const tl=[{t:created,w:'reported',g:1}];
    if(status!=='active')tl.push({t:created+20*60000+r()*3e6,w:'notified',g:1});
    if(status==='treated')tl.push({t:created+2*3600000+r()*5e6,w:r()<.5?'sand':'salt',g:1});
    out.push({id:uid(),coords:seg,street:st.name||'',sev,note:'',created,status,tl,confirms:Math.floor(r()*6),party:partyFor(st.cls,r),sample:true});
  }
  return out;
}
function loadReports(){
  const saved=store.get(slot(),null),id=city.id;let list=Array.isArray(saved)?saved:saved?.list||[];
  /* earlier versions could save the placeholder map's invented streets into a real city */
  if(mode==='live'&&list.filter(r=>r.sample&&NAMES.includes(r.street)).length>2)list=list.filter(r=>r.mine);
  if(list.some(r=>r.sample)){
    /* keep sample reports looking fresh: shift their generated times by the time since the last visit */
    const d=Date.now()-(saved.at||Date.now());
    const cap=Date.now()-8*60000;for(const r of list)if(r.sample){r.created=Math.min(r.created+d,cap);for(const e of r.tl)if(e.g)e.t=Math.max(r.created,Math.min(e.t+d,Date.now()))}
    reports=list;loaded=true;save();refresh();return Promise.resolve();
  }
  /* samples need streets. What people reported while the map was still loading, or offline, always stays. */
  reports=list.filter(r=>r.mine);
  return new Promise(done=>{
    const go=()=>{if(id!==city.id)return done();const s=makeSamples();reports=[...reports.filter(r=>r.mine),...s];loaded=true;noMap=!s.length;if(s.length||reports.length)save();refresh();done()};
    if(view.whenIdle)view.whenIdle(go);else go()});
}
let noMap=false,lost=0;
/* a map that never arrives ends in an answer, not in endless placeholders */
function watch(){clearTimeout(lost);const id=city.id;lost=setTimeout(()=>{if(loaded||id!==city.id)return;noMap=loaded=true;reports=(store.get(slot(),null)?.list||[]).filter(r=>r.mine);refresh()},12000)}
function again(){noMap=loaded=false;show(ui.screen,{},true);view.retry?.();view.ready(loadReports);watch()}

/* ---------- weather (Open-Meteo) ---------- */
async function loadWx(){
  const id=city.id;$('#wxTxt').innerHTML='<i class="sk"></i>';
  if(mode!=='live'){const n=Date.now();wx={sample:true,now:-3,off:0,hours:[-2,-2,-3,-4,-4,-5,-5,-4,-3,-2,-1,0].map((v,i)=>({t:n+i*3600000,temp:v,pr:i===1||i===2?.3:0}))};paintWx();return}
  try{
    const u=`https://api.open-meteo.com/v1/forecast?latitude=${(+city.lat).toFixed(2)}&longitude=${(+city.lon).toFixed(2)}&current=temperature_2m&hourly=temperature_2m,precipitation&forecast_hours=12&past_hours=3&timezone=auto&timeformat=unixtime`;
    const q=await fetch(u);if(!q.ok)throw 0;const j=await q.json();if(id!==city.id)return;
    const hrs=j.hourly.time.map((x,i)=>({t:x*1000,temp:j.hourly.temperature_2m[i],pr:j.hourly.precipitation[i]}));
    wx={sample:false,now:j.current.temperature_2m,off:j.utc_offset_seconds||0,past:hrs.slice(0,3),hours:hrs.slice(3,15),at:Date.now()};
    store.set('wx:'+city.id,wx);paintWx();
  }catch(e){if(id!==city.id)return;const old=store.get('wx:'+id,null);if(old){wx={...old,stale:true};paintWx()}else{wx=null;$('#wxTxt').textContent=t('noFc')}}
}
/* hours shown in the city's own time zone, whatever the phone's zone is */
const cityHour=ts=>new Date(ts+(wx?.off||0)*1000).getUTCHours();
function risk(){
  if(!wx)return null;const all=[...(wx.past||[]),...wx.hours];
  const wet=all.some(h=>h.pr>0),freezeSoon=wx.hours.some(h=>h.temp<=0),cold=wx.now<=1;
  if(wet&&(freezeSoon||cold))return{lv:'high',k:'riskHigh',d:'descHigh'};
  if(freezeSoon||cold)return{lv:'med',k:'freezing',d:'descMed'};
  return{lv:'low',k:'low',d:'descLow'};
}
function paintWx(){const k=risk();if(!k)return;$('#wxTxt').innerHTML=`<b>${Math.round(wx.now)}°</b> · ${esc(t(k.k==='riskHigh'?'riskChip':k.k))}`;$('#wxDot').style.color=k.lv==='high'?'var(--pink)':k.lv==='med'?'var(--blu)':'var(--white-60)';names();rime()}

/* frost creeps in over the edges of the map when it is actually freezing in that city */
let rimeF=null;
function rime(){const c=$('#rime'),cold=wx?Math.max(0,Math.min(1,(1-wx.now)/13)):0;c.style.opacity=cold?1:0;if(!cold||!window.Frost)return;
  rimeF=new Frost(c,{reach:.07+cold*.17,density:1.7,seed:city.name.length*31+7});rimeF.still()}
let rzT=0;addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(wx)rime()},250)});

/* ---------- sheet ---------- */
const sheet=$('#sheet'),body=$('#body');
const phone=()=>!matchMedia('(min-width:900px)').matches;
function setSheet(s){sheet.classList.remove('full','min');if(s)sheet.classList.add(s);$('#grab').setAttribute('aria-expanded',s==='full');if(s!=='full')tour?.due()}
/* the resting height fits what is on the sheet, so nothing important sits below the screen edge */
let peek=316;
function detent(){if(!phone())return;const fit=ui.screen==='route'||ui.screen==='report'&&ui.rstep!==2;let h=innerHeight<560?Math.max(150,innerHeight*.45):316;
  if(fit){const l=body.querySelector('.opts')||body.lastElementChild;h=Math.max(200,Math.min(innerHeight*(ui.screen==='route'||ui.rstep===1?.5:.64),l.offsetTop+l.offsetHeight+14-body.offsetTop+28))}
  peek=Math.round(h);document.documentElement.style.setProperty('--peek',peek+'px')}
body.addEventListener('scroll',()=>{if(phone()&&body.scrollTop>6&&!sheet.classList.contains('full'))setSheet('full')},{passive:true});
addEventListener('resize',detent);
/* a Home Screen app on iOS can get a page that ends above the bottom of the screen, by the height of the status
   bar (WebKit bug 313800). The home indicator then sits in that strip, outside the page, so the page must not
   leave room for it a second time. */
function strip(){const up=innerHeight>innerWidth,H=up?Math.max(screen.width,screen.height):Math.min(screen.width,screen.height),gap=navigator.standalone===true?Math.max(0,H-innerHeight):0;
  document.documentElement.style.setProperty('--short',gap+'px')}
strip();for(const e of['resize','pageshow'])addEventListener(e,strip);
{let y0=null,base=0,last=[];const g=$('#grab');
  const cur=()=>new DOMMatrix(getComputedStyle(sheet).transform).m42;
  sheet.addEventListener('pointerdown',e=>{if(!phone()||!e.target.closest('#grab,.hdr')||e.target.closest('button'))return;y0=e.clientY;base=cur();last=[[e.timeStamp,e.clientY]];sheet.classList.add('drag');sheet.setPointerCapture(e.pointerId)});
  sheet.addEventListener('pointermove',e=>{if(y0==null)return;last.push([e.timeStamp,e.clientY]);if(last.length>6)last.shift();let y=base+e.clientY-y0;if(y<0)y=-Math.pow(-y,.72);sheet.style.transform=`translateY(${y}px)`});
  const up=e=>{if(y0==null)return;const dy=e.clientY-y0,a=last[0],b=last[last.length-1],v=b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0]):0,full=sheet.classList.contains('full');y0=null;const at=cur();sheet.classList.remove('drag');sheet.getBoundingClientRect();sheet.style.transform='';
    if(Math.abs(dy)<6)return setSheet(full?'':'full');
    if(Math.abs(v)>.45)return setSheet(v<0?'full':full?'':'min');
    const H=sheet.offsetHeight,stops=[['full',0],['',H-peek],['min',H-150]];setSheet(stops.reduce((m,s)=>Math.abs(s[1]-at)<Math.abs(m[1]-at)?s:m)[0])};
  sheet.addEventListener('pointerup',up);sheet.addEventListener('pointercancel',up);
  g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSheet(sheet.classList.contains('full')?'':'full')}});
}
/* page change inside the sheet: the old page slides out under the new one, and the street name you tapped
   travels from its card to the headline (and back), so list and detail read as one object */
function leave(prev,next){
  sheet.querySelectorAll('.leaving').forEach(g=>g.remove());
  const g=body.cloneNode(true),y=body.scrollTop,top=body.offsetTop,h=body.clientHeight,pair=[['list','detail'],['mine','detail'],['detail','list'],['detail','mine']].some(p=>p[0]===prev&&p[1]===next)&&ui.sel,B=body.getBoundingClientRect();
  if(prev==='list')ui.listY=y;
  const name=scr=>body.querySelector(scr==='detail'?'h2':`[data-open="${ui.sel}"] h3`),seen=el=>{const q=el.getBoundingClientRect();return q.bottom>B.top&&q.top<Math.min(B.bottom,innerHeight)?q:null};
  const a=pair&&name(prev),ra=a&&seen(a),za=ra&&parseFloat(getComputedStyle(a).fontSize);if(ra)g.querySelector(prev==='detail'?'h2':`[data-open="${ui.sel}"] h3`).style.visibility='hidden';
  /* leave from wherever the page had got to */
  [...body.children].forEach((e,i)=>{const c=getComputedStyle(e);g.children[i].style.opacity=c.opacity;g.children[i].style.transform=c.transform});
  g.removeAttribute('id');g.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));g.className='leaving';g.inert=true;g.setAttribute('aria-hidden','true');g.style.top=top+'px';g.style.height=h+'px';
  return dir=>{sheet.append(g);g.scrollTop=y;const done=()=>g.remove();
    const out=anim(g,{opacity:[1,0],x:[0,dir*-36]},{duration:.2,easing:[.4,0,1,1]});ended(out).then(done);
    if(!ra)return;const b=name(next),rb=b&&seen(b);if(!rb)return;const k=za/parseFloat(getComputedStyle(b).fontSize);
    let host=b;while(host.parentNode!==body)host=host.parentNode;
    /* the page itself must not add its own offset to the travelling name */
    anim(host,{opacity:[1,1],x:[0,0],y:[0,0]},{duration:.01});b.style.width='max-content';b.style.maxWidth='100%';host.style.position='relative';host.style.zIndex=4;
    const mv=anim(b,{x:[ra.left-rb.left,0],y:[ra.top-rb.top,0],scale:[k,1],originX:[0,0],originY:[0,0]},{type:'spring',stiffness:330,damping:33});ended(mv).then(()=>{b.removeAttribute('style');host.style.position=host.style.zIndex=''});
    /* the line of detail waits until the name has passed over it */
    if(next==='detail'&&b.nextElementSibling)anim(b.nextElementSibling,{opacity:[0,1]},{duration:.25,delay:.2})}
}
const DEPTH={route:1,list:0,mine:1,settings:1,forecast:1,detail:2,report:1,edit:3,notify:3};
function show(screen,opts={},quiet){
  Object.assign(ui,opts);const prev=ui.screen;ui.screen=screen;if(!quiet&&screen!=='list')endTitle();
  const html=({route:vRoute,list:vList,mine:vMine,settings:vSettings,detail:vDetail,report:vReport,edit:vForm,notify:vNotify,forecast:vForecast})[screen]();
  const had=body.contains(document.activeElement)?document.activeElement:null,key=had&&(had.id?'#'+had.id:Object.entries(had.dataset).map(([k,v])=>`[data-${k}="${CSS.escape(v)}"]`).join(''));
  const cut=!quiet&&M&&prev!==screen?leave(prev,screen):null;
  body.innerHTML=html;if(!quiet)body.scrollTop=cut&&screen==='list'?ui.listY||0:0;
  if(had){const same=quiet&&key?body.querySelector(key):null;(same||body.querySelector('.back')||body.querySelector('button'))?.focus({preventScroll:true})}
  if(!quiet){const dir=Math.sign((DEPTH[screen]??0)-(DEPTH[prev]??0));anim(body.children,{opacity:[0,1],x:[dir*28,0],y:dir?[0,0]:[10,0]},{...spring,delay:stagger(.025,{startDelay:.05})});cut?.(dir)}
  detent();
  {const on=screen==='list'||screen==='mine';pop($('#fab'),on,24,{delay:.08});pop($('#dock'),on,0)}view.peek(null);if(screen==='forecast'&&!quiet)drip();
  view.select(['detail','notify','edit'].includes(screen)||(screen==='report'&&ui.rstep===3)?ui.sel:null);
  if(screen==='detail'||screen==='edit')loadPhoto();
  if(trip&&screen==='route'&&trip.sig&&trip.sig!==iceSig())plan({keep:true});
  if(screen==='list')tour?.due();
}
const refresh=()=>{view.setReports(reports);show(ui.screen,{},true)};
const backBtn=(go,label)=>`<button class="back" data-go="${go}">${ic('back',20)}${esc(t(label||'back'))}</button>`;

function card(r,ref){const d=dist(ref,mid(r.coords)),b=bearing(ref,mid(r.coords)),done=r.status==='treated';
  return `<button class="card" data-open="${r.id}">
    <span class="txt"><h3>${esc(streetOf(r))}</h3><p>${fmtD(d)} ${compass(b)} · ${ago(r.created)}${r.mine?`<span class="tag you">${t('you')}</span>`:''}</p></span>
    <span class="badge${done?' done':''}" style="--c:${SEV[r.sev].c}">${done?ic('tick',20):sevIc(r.sev,22)}</span></button>`}
const skeleton='<div class="card sk-card" aria-hidden="true"><span class="txt"><i class="sk" style="width:52%"></i><i class="sk s" style="width:34%"></i></span><span class="badge"></span></div>'.repeat(5);
function vList(){
  const ref=refPt(),mine=reports.filter(r=>r.mine).length;
  const f=reports.filter(r=>ui.tab==='all'||(ui.tab==='treated'?r.status==='treated':r.status!=='treated')).sort((a,b)=>dist(ref,mid(a.coords))-dist(ref,mid(b.coords)));
  const tab=k=>`<button data-tab="${k}" aria-pressed="${ui.tab===k}">${t(k)}</button>`;
  return `<div class="stick"><div class="hdr"><div class="lbl">${t((reports.some(r=>r.sample)?'sN':'n')+(me?'earYou':'earCenter'))} · ${loaded?f.length:'…'}</div><div class="row" style="gap:6px"><button class="ib" data-go="mine" aria-label="${t('mine')}">${ic('user',22)}${mine?`<em>${mine}</em>`:''}</button><button class="ib" data-go="settings" aria-label="${t('settings')}">${ic('settings',22)}</button></div></div>
  <div class="tabs" style="--i:${['active','treated','all'].indexOf(ui.tab)}"><i class="thumb"></i>${tab('active')}${tab('treated')}${tab('all')}</div></div>
  ${loaded&&noMap&&online?`<div class="box row" role="alert" style="margin:4px 0 8px"><span style="flex:1;font-size:15px;line-height:1.25">${t('mapFail')}</span><button class="btn bl" style="height:44px;flex:none" data-act="again">${t('again')}</button></div>`:''}
  ${!loaded?skeleton:f.length?f.map(r=>card(r,ref)).join(''):noMap&&online?'':`<div class="empty">${t(noMap&&!online?'emptyOffline':ui.tab==='treated'?'emptyTreated':'emptyActive')}</div>`}
  <p class="note">${t('demoNote')}</p>`;
}
function vMine(){const ref=refPt(),l=reports.filter(r=>r.mine).sort((a,b)=>b.created-a.created);
  return `${backBtn('list')}<div class="lbl">${esc(city.name)}</div><h2>${t('mine')}</h2><div style="height:10px"></div>${l.length?l.map(r=>card(r,ref)).join(''):`<div class="empty">${t('emptyMine')}</div>`}`}
const tlText=e=>T.en[e.w]?t(e.w,{p:e.p?t('p_'+e.p).toLowerCase():''}):e.w;
function vDetail(){
  const r=reports.find(x=>x.id===ui.sel);if(!r)return vList();
  const ref=me||ui.ref||refPt(),d=dist(ref,mid(r.coords)),b=bearing(ref,mid(r.coords)),done=r.status==='treated';
  return `${backBtn(ui.from||'list')}
  <div class="sev" style="color:${done?'var(--white-60)':SEV[r.sev].c}">${done?ic('tick',18):sevIc(r.sev,18)} ${t(done?'treated':SEV[r.sev].k)}</div>
  <h2>${esc(streetOf(r))}</h2>
  <div class="mut">${fmtD(d)} ${compass(b)} · ${t('stretch',{n:meters(r.coords)})} · ${ago(r.created)}${r.sample?`<span class="tag">${t('sample')}</span>`:r.mine?`<span class="tag you">${t('you')}</span>`:''}</div>
  ${r.photo?`<img class="photo" id="photo" alt="${esc(t('photoOf',{s:streetOf(r)}))}">`:''}
  ${r.note?`<div class="box">${esc(r.note)}</div>`:''}
  <div class="box"><div class="row" style="justify-content:space-between;margin-bottom:10px"><span class="up">${t(done?'icedQ':'stillQ')}</span><span class="mut cnt">${r.confirms===1?t('confirm1'):t('confirms',{n:r.confirms})}</span></div>
  ${done?`<button class="btn w pk" data-act="refreeze">${t('btnIced')}</button>`:`<div class="grid2"><button class="btn pk" data-act="confirm">${t('btnStill')}</button><button class="btn" data-act="treated">${t('btnTreated')}</button></div>`}</div>
  <div class="box"><div class="up" style="margin-bottom:12px">${t('status')}</div><ul class="tl" style="--c:${done?'var(--white-60)':SEV[r.sev].c}">${r.tl.map((s,i)=>`<li class="${i===r.tl.length-1?'on':''}">${esc(tlText(s))}<small>${clock(s.t)}</small></li>`).join('')}</ul></div>
  ${done?'':`<button class="btn w bl" data-go="notify">${t(r.status==='notified'?'notifyAgain':'notify')}</button>`}
  ${r.mine?(ui.confirmDel?`<div class="confirm"><b>${t('delQ')}</b><p class="mut" style="margin:4px 0 12px">${t('delSub')}</p><div class="grid2"><button class="btn" data-act="keep">${t('keep')}</button><button class="btn bl" data-act="del">${ic('del',20)}${t('del')}</button></div></div>`
    :`<div class="grid2" style="margin-top:8px"><button class="btn ghost" data-act="edit">${ic('edit',20)}${t('edit')}</button><button class="btn ghost" data-act="askDel">${ic('del',20)}${t('del')}</button></div>`):''}`;
}
function loadPhoto(){const r=reports.find(x=>x.id===ui.sel);if(!r||!r.photo)return;idb.get(r.id).then(u=>{const el=$('#photo');if(el&&u){el.src=u;anim(el,{opacity:[0,1]},{duration:.3})}else if(el)el.remove()})}
function vReport(){
  const st=ui.rstep;
  if(st===1){const n=(ui.taps||[]).length;return `<button class="back" data-act="cancel">${ic('back',20)}${t('cancel')}</button>
    <div class="lbl">${t('step1')}</div><h2>${n>1?t('drawn',{m:meters(ui.draft)}):t('drawT')}</h2>
    <p class="mut" style="margin:4px 0 12px">${t(n>1?(ui.along?'pathMore':'pathStraight'):'pathHelp')}${keys&&!matchMedia('(pointer:coarse)').matches?' '+t('pathKeys'):''}</p>
    <div class="grid2" style="margin-bottom:8px"><button class="btn" data-act="undoPt" ${n?'':'disabled'}>${ic('undo',20)}${t('undoPt')}</button><button class="btn pk" data-act="pathDone" ${n>1?'':'disabled'}>${t('done')}</button></div>
    <button class="btn w" data-act="here" ${mode==='live'?'':'disabled'}>${ic('gps',20)}${t('here')}</button>
    ${mode==='live'?'':`<p class="note">${t('locPreview')}</p>`}`}
  if(st===2)return vForm();
  const r=reports.find(x=>x.id===ui.sel);
  return `<div class="mission" id="mis"><svg class="crk" aria-hidden="true"></svg><div class="st">${t('stamp')}</div><p>${esc(streetOf(r))}</p><p class="mut" style="font-size:16px;margin-top:6px;color:${SEV[r.sev].c};display:flex;gap:6px;justify-content:center;align-items:center">${sevIc(r.sev,16)} ${t(SEV[r.sev].k)}</p></div>
  <button class="btn w bl" data-go="notify" style="margin-bottom:8px">${t('notify')}</button>
  <button class="btn w" data-go="list">${t('done')}</button>`;
}
function vForm(){
  const editing=ui.screen==='edit';
  return `${editing?backBtn('detail'):`<button class="back" data-act="back1">${ic('back',20)}${t('back')}</button>`}
    <div class="lbl">${t(editing?'editTitle':'step2')}</div>
    <div class="sevpick" role="group" aria-label="${t('sevL')}">${[1,2,3].map(k=>`<button data-sev="${k}" aria-pressed="${ui.sev===k}" style="color:${SEV[k].c}">${sevIc(k,24)}<span style="color:var(--white-100)">${t(SEV[k].k)}</span></button>`).join('')}</div>
    <label class="ph${ui.photo?' has':''}" id="phBox">${ui.photo?`<img src="${ui.photo}" alt="${esc(t('photoNew'))}"><button type="button" class="rm" data-act="rmPhoto">${ic('close',16)}${t('photoRm')}</button>`:`${ic('camera',22)}<span>${t('photo')}</span>`}<input type="file" accept="image/*" id="phIn" aria-label="${t('photo')}"></label>
    <label class="fld"><span>${t('where')}</span><input id="fStreet" value="${esc(ui.street||'')}" placeholder="${t('wherePh')}" maxlength="60"></label>
    <label class="fld"><span>${t('noteL')}</span><input id="fNote" value="${esc(ui.note||'')}" placeholder="${t('notePh')}" maxlength="200"></label>
    ${editing?'':`<p class="note">${t('stretch',{n:meters(ui.draft)})}</p>`}
    <button class="btn w pk" data-act="${editing?'saveEdit':'submit'}" id="submit" ${ui.sev?'':'disabled'}>${t(editing?'save':'mark')}</button>`;
}
function msg(r,p){const m=mid(r.coords),la=m[1].toFixed(5),lo=m[0].toFixed(5);
  return t('msg',{street:streetOf(r),city:city.name,url:`https://www.openstreetmap.org/?mlat=${la}&mlon=${lo}#map=19/${la}/${lo}`,sev:t(SEV[r.sev].k),n:meters(r.coords),when:clock(r.created),note:r.note?t('msgNote',{note:r.note}):''})}
function vNotify(){
  const r=reports.find(x=>x.id===ui.sel);if(!r)return vList();const p=ui.party||r.party;
  return `${backBtn('detail')}
  <div class="lbl">${t('notifyLbl')}</div><h2>${esc(streetOf(r))}</h2>
  ${r.sample?`<div class="box" style="margin-bottom:0">${t('sampleSend')}</div>`:''}
  <div class="up" style="margin:14px 2px 8px;font-size:15px">${t('who')} <span class="mut">${t('best')}</span></div>
  <div class="parties" role="group" aria-label="${t('who')}">${PARTIES.map(k=>`<button data-party="${k}" aria-pressed="${p===k}"><span class="up">${t('p_'+k)}</span><small>${t('p_'+k+'_d')}</small></button>`).join('')}</div>
  <label class="fld"><span>${t('message')}</span><textarea id="fMsg">${esc(msg(r,p))}</textarea></label>
  <div class="grid2"><button class="btn" data-act="copy">${ic('copy',20)}${t('copy')}</button><button class="btn bl" data-act="sent">${t('sent')}</button></div>
  <p class="note">${t('notifyNote')}</p>`;
}
/* hours below zero hang from the 0° line as icicles, hours above it stand on it as meltwater */
function icicles(hs){
  const W=Math.max(336,body.clientWidth-60),H=212,cw=W/hs.length,wide=Math.min(cw,34),lo=Math.min(0,...hs.map(h=>h.temp)),hi=Math.max(0,...hs.map(h=>h.temp)),top=26,bot=H-46,span=Math.max(hi-lo,5),px=(bot-top-30)/span,y0=top+hi*px+(hi>0?14:0),r=rng(city.id);
  const ledge=hs.map((h,i)=>h.temp<=0?i:-1).filter(i=>i>=0);
  let ice='',melt='',txt='';
  hs.forEach((h,i)=>{const x=i*cw,c=x+cw/2,v=Math.round(h.temp),wet=h.pr>0;
    if(h.temp<=0){const L=5-h.temp*px,w=wide*.43*(.86+r()*.22),lean=(r()-.5)*3,j=(r()-.5)*3;
      ice+=`<path class="ice" style="--d:${i}" d="M${c-w} ${y0}C${c-w*.72} ${y0+L*.22} ${c-w*.36+j} ${y0+L*.52} ${c-1.3+lean} ${y0+L-1.4}Q${c+lean} ${y0+L+1.2} ${c+1.3+lean} ${y0+L-1.4}C${c+w*.3+j} ${y0+L*.5} ${c+w*.76} ${y0+L*.26} ${c+w} ${y0}Z"/><path class="shine" style="--d:${i}" d="M${c-w*.5} ${y0+3}Q${c-w*.24} ${y0+L*.3} ${c-1.2+lean*.6} ${y0+L*.72}"/>`;
      txt+=`<text x="${c}" y="${y0+L+15}">${v}°</text>`}
    else{const L=Math.max(3,h.temp*px);melt+=`<rect class="melt" style="--d:${i}" x="${c-wide*.3}" y="${y0-L}" width="${wide*.6}" height="${L}" rx="2"/>`;txt+=`<text x="${c}" y="${y0-L-7}">${v}°</text>`}
    txt+=`<text class="h" x="${c}" y="${H-6}">${String(cityHour(h.t)).padStart(2,'0')}</text>`;
    if(wet)txt+=`<path class="drop" d="M${c} ${H-34}c3 4 4.2 5.6 4.2 7.6a4.2 4.2 0 0 1-8.4 0c0-2 1.2-3.6 4.2-7.6Z"/>`});
  const run=ledge.length?`<path class="ledge" d="M${ledge[0]*cw+1} ${y0-1.5}H${(ledge[ledge.length-1]+1)*cw-1}"/>`:'';
  return `<svg class="ici" viewBox="0 0 ${W} ${H}" style="--y:${y0}px" role="img" aria-label="${t('barsAlt',{a:Math.round(hs[0].temp),b:Math.round(hs[hs.length-1].temp)})}: ${hs.map(h=>`${cityHour(h.t)}:00 ${Math.round(h.temp)}°`).join(', ')}"><path class="zero" d="M0 ${y0}H${W}"/>${melt}${ice}${run}${txt}</svg>`;
}
function drip(){const g=body.querySelector('.ici');if(!g||reduce)return;g.style.setProperty('--w',ui.rise?'.34s':'.08s');g.classList.add('grow')}
function vForecast(){
  if(!wx)return `${backBtn('list')}<div class="empty">${t('fcNA')}</div>`;
  const k=risk(),hs=wx.hours;
  return `${backBtn('list')}
  <div class="lbl">${t('next12')} · ${esc(city.name)}${wx.sample?`<span class="tag">${t('sampleData')}</span>`:''}</div>
  <h2 style="color:${k.lv==='high'?'var(--pink)':'var(--white-100)'}">${t(k.k)}</h2>
  <div class="mut">${t(k.d,{t:Math.round(wx.now)})}</div>
  ${wx.stale?`<p class="note">${t('asOf',{time:clock(wx.at)})}</p>`:''}
  <div class="box">${icicles(hs)}
  <p class="note">${t('bars')}</p></div>
  <p class="note">${t('riskNote')}${mode==='live'?` <a href="https://open-meteo.com/" target="_blank" rel="noopener">${t('wxBy')}</a> (CC BY 4.0)`:''}</p>`;
}
function vSettings(){
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  return `${backBtn('list')}<h2>${t('settings')}</h2>
  <div class="box"><div class="up" style="margin-bottom:10px">${t('language')}</div><div class="seg"><button data-lang="en" aria-pressed="${lang==='en'}">English</button><button data-lang="pl" aria-pressed="${lang==='pl'}">Polski</button></div></div>
  <div class="box"><div class="up" style="margin-bottom:10px">${t('install')}</div>${standalone?`<p style="margin:0">${t('installed')}</p>`:`<ol class="steps"><li>${ic('share',22)}<span>${t('iosSteps1')} <b>${t('iosShare')}</b></span></li><li>${ic('addsq',22)}<span>${t('iosSteps2')} <b>${t('iosAdd')}</b></span></li></ol><p class="note" style="margin:12px 0 0">${t('android')}</p>`}</div>
  <div class="box"><div class="up" style="margin-bottom:10px">${t('tourBox')}</div><button class="btn w" data-act="tour">${t('tourGo')}</button></div>
  <div class="box"><div class="up" style="margin-bottom:10px">${t('demo')}</div><button class="btn w" data-act="reset">${t('reset')}</button></div>
  <div class="box"><div class="up" style="margin-bottom:8px">${t('about')}</div><p style="margin:0">${t('aboutTxt')}</p><nav class="legal" aria-label="${t('about')}"><a href="privacy.html">${t('privacy')}</a><a href="terms.html">${t('terms')}</a><a href="terms.html#credits">${t('creditsL')}</a></nav></div>
  <div class="box"><div class="up" style="margin-bottom:8px">${t('data')}</div><p style="margin:0 0 12px">${t('dataTxt')}</p>${ui.confirmErase?`<div class="confirm" style="margin:0"><b>${t('eraseQ')}</b><p class="mut" style="margin:4px 0 12px">${t('eraseSub')}</p><div class="grid2"><button class="btn" data-act="keepData">${t('keep')}</button><button class="btn bl" data-act="erase">${ic('del',20)}${t('eraseYes')}</button></div></div>`:`<button class="btn w" data-act="askErase">${t('erase')}</button>`}</div>`;
}

/* ---------- actions ---------- */
body.addEventListener('input',e=>{if(e.target.id==='fStreet'){ui.street=e.target.value;ui.typed=true}if(e.target.id==='fNote')ui.note=e.target.value});
body.addEventListener('change',async e=>{
  if(e.target.id!=='phIn'||!e.target.files[0])return;
  try{ui.photo=await shrink(e.target.files[0]);show(ui.screen,{},true);anim($('#phBox img'),{opacity:[0,1],scale:[.96,1]},spring)}catch(err){toast(t('photoErr'))}
});
body.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.lang)return setLang(d.lang);
  if(d.tab){const was=ui.tab,at=new DOMMatrix(getComputedStyle($('.tabs .thumb')).transform).m41;ui.tab=d.tab;show('list',{},true);const to=['active','treated','all'].indexOf(ui.tab);if(was!==ui.tab){const th=$('.tabs .thumb');anim(th,{x:[at,to*th.offsetWidth]},spring);anim(body.querySelectorAll('.card'),{opacity:[.35,1],y:[8,0]},{...spring,delay:stagger(.018)})}return}
  if(d.way){if(trip.pick===+d.way)return;trip.pick=+d.way;show('route',{},true);return paintTrip(true)}
  if(d.open){ui.from=ui.screen==='mine'?'mine':'list';ui.confirmDel=false;ui.ref=refPt();ui.sel=d.open;const r=reports.find(x=>x.id===d.open);view.fit(r.coords);setSheet('');return show('detail')}
  if(d.go){ui.confirmErase=false;if(d.go==='notify')ui.party=null;if(d.go==='detail')ui.confirmDel=false;if(d.go==='list'||d.go==='mine')setSheet('');if(['settings','mine'].includes(d.go))setSheet('full');return show(d.go)}
  if(d.sev){ui.sev=+d.sev;$$('[data-sev]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#submit').disabled=false;anim(b,{scale:[.97,1]},spring);return}
  if(d.party){ui.party=d.party;$$('[data-party]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  const r=reports.find(x=>x.id===ui.sel);
  switch(d.act){
    case'confirm':if(!commit(r,()=>{r.confirms++;r.tl.push({t:Date.now(),w:'confirmed'})}))return;toast(t('thanks'));refresh();anim($('.cnt'),{y:[12,0],opacity:[0,1]},spring);return;
    case'treated':if(!commit(r,()=>{r.status='treated';r.tl.push({t:Date.now(),w:'marked'})}))return;toast(t('markedT'));return refresh();
    case'refreeze':if(!commit(r,()=>{r.status='active';r.confirms++;r.tl.push({t:Date.now(),w:'iced'})}))return;return refresh();
    case'again':return again();
    case'tour':setSheet('');show('list');return tour?.replay();
    case'endTrip':return endTrip();
    case'start':return openFind('from');
    case'replan':return plan();
    case'cancel':endReport();return show('list');
    case'undoPt':ui.taps.pop();paintDraft();hint();return show('report',{},true);
    case'pathDone':return toStep2();
    case'back1':ui.rstep=1;setSheet('');startTap();return show('report');
    case'here':return hereReport();
    case'rmPhoto':e.preventDefault();ui.photo=null;return show(ui.screen,{},true);
    case'submit':{const nr={id:uid(),coords:ui.draft,street:(ui.street||'').trim().slice(0,60),sev:ui.sev,note:(ui.note||'').trim().slice(0,200),created:Date.now(),status:'active',tl:[{t:Date.now(),w:'reportedYou'}],confirms:0,party:partyFor((view.nearest(mid(ui.draft))||{}).cls||'',Math.random),mine:true,photo:!!ui.photo};
      b.disabled=true;(async()=>{
      if(ui.photo&&!await idb.put(nr.id,ui.photo)){nr.photo=false;toast(t('storageFull'))}
      reports.unshift(nr);if(!save()){reports.shift();idb.del(nr.id);b.disabled=false;return toast(t('saveFail'))}
      ui.sel=nr.id;ui.rstep=3;endReport(true);view.setReports(reports);show('report');
      stampIt()})();return}
    case'edit':Object.assign(ui,{sev:r.sev,street:r.street,note:r.note,photo:undefined,confirmDel:false});setSheet('full');show('edit');if(r.photo)idb.get(r.id).then(u=>{if(ui.screen==='edit'&&ui.photo===undefined&&u){ui.photo=u;show('edit',{},true)}});return;
    case'saveEdit':{const ph=ui.photo;if(!commit(r,()=>{r.sev=ui.sev;r.street=(ui.street||'').trim().slice(0,60);r.note=(ui.note||'').trim().slice(0,200);r.photo=ph===undefined?r.photo:!!ph;r.tl.push({t:Date.now(),w:'edited'})}))return;
      if(ph)idb.put(r.id,ph).then(ok=>{if(!ok){r.photo=false;save();toast(t('storageFull'))}});else if(ph===null)idb.del(r.id);
      view.setReports(reports);toast(t('saved'));return show('detail')}
    case'askDel':ui.confirmDel=true;show('detail',{},true);anim($('.confirm'),{opacity:[0,1],y:[8,0]},spring);$('.confirm').scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});return;
    case'keep':ui.confirmDel=false;return show('detail',{},true);
    case'del':{const i=reports.indexOf(r),gone=r;let ph=null;reports.splice(i,1);if(!save()){reports.splice(i,0,gone);return toast(t('saveFail'))}idb.get(r.id).then(u=>{ph=u;idb.del(r.id)});view.setReports(reports);ui.confirmDel=false;setSheet('');show(ui.from||'list');
      toast(t('deleted'),t('undo'),()=>{reports.splice(i,0,gone);if(ph)idb.put(gone.id,ph);save();view.setReports(reports);show(ui.screen,{},true)});return}
    case'copy':{const txt=$('#fMsg').value;navigator.clipboard?.writeText(txt).then(()=>toast(t('copied')),()=>{$('#fMsg').select();toast(t('selCopy'))});return}
    case'sent':{const p=ui.party||r.party;if(!commit(r,()=>{r.status='notified';r.party=p;r.tl.push({t:Date.now(),w:'sentTo',p})}))return;toast(t('loggedSent'));return show('detail')}
    case'askErase':case'keepData':ui.confirmErase=d.act==='askErase';show('settings',{},true);if(ui.confirmErase){const c=$('.confirm');c.querySelector('button').focus({preventScroll:true});anim(c,{opacity:[0,1],y:[8,0]},spring);c.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'})}else body.querySelector('[data-act=askErase]').focus({preventScroll:true});return;
    case'erase':b.disabled=true;return eraseAll();
    case'reset':{const was=reports;reports=[...reports.filter(x=>x.mine),...makeSamples()];if(!save()){reports=was;return toast(t('saveFail'))}}view.setReports(reports);toast(t('resetDone'));return;
  }
});
/* everything this app ever saved: settings, reports and places, photos, map areas */
async function eraseAll(){
  try{for(const k of Object.keys(localStorage))if(k.startsWith('vice:'))localStorage.removeItem(k)}catch(e){}
  await idb.clear();
  try{for(const k of await caches.keys())if(k.startsWith('vice-'))await caches.delete(k)}catch(e){}
  location.reload()}
/* the stamp comes down on the pane and the pane gives */
function stampIt(){
  const box=$('#mis'),svg=box.querySelector('.crk'),W=box.clientWidth,H=box.clientHeight,r=rng(Date.now()),cx=W*(.3+r()*.4),cy=H*.34,arms=11,rays=[];let d='',thin='';
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  for(let i=0;i<arms;i++){let a=i/arms*6.283+(r()-.5)*.4,x=cx,y=cy;const pts=[[x,y]];for(let k=0;k<9&&x>-9&&x<W+9&&y>-9&&y<H+9;k++){const l=13+r()*17+k*4;a+=(r()-.5)*.42;x+=Math.cos(a)*l;y+=Math.sin(a)*l;pts.push([x,y]);if(r()<.3){const b=a+(r()<.5?-1:1)*(.5+r()*.5);thin+=`M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(b)*(14+r()*20)).toFixed(1)} ${(Math.sin(b)*(14+r()*20)).toFixed(1)}`}}rays.push(pts);d+='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}
  for(const ring of[1,3])for(let i=0;i<arms;i++){const p=rays[i][ring],q=rays[(i+1)%arms][ring];if(p&&q&&r()<.72)thin+=`M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`}
  const o=box.getBoundingClientRect(),holes=[...box.querySelectorAll('.st,p')].map(e=>{const g=document.createRange();g.selectNodeContents(e);const q=g.getBoundingClientRect();return`<rect x="${q.left-o.left-9}" y="${q.top-o.top-3}" width="${q.width+18}" height="${q.height+6}" rx="8" fill="#000"/>`}).join('');
  svg.innerHTML=`<defs><filter id="soft"><feGaussianBlur stdDeviation="4"/></filter><mask id="words" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/><g filter="url(#soft)">${holes}</g></mask></defs><g mask="url(#words)"><path class="a" pathLength="1" d="${d}"/><path class="b" d="${thin}"/></g>`;
  if(reduce||!M)return;
  svg.querySelector('.a').style.strokeDasharray=1;
  anim($('#mis .st'),{scale:[2.4,1],opacity:[0,1],rotate:[-13,-4]},{duration:.19,easing:[.6,0,.9,.4]});
  anim(svg.querySelector('.a'),{strokeDashoffset:[1,0]},{duration:.34,delay:.17,easing:[.1,.8,.2,1]});anim(svg.querySelector('.b'),{opacity:[0,1]},{duration:.16,delay:.3});
  anim(box,{y:[0,5,-2,0],x:[0,-3,2,0]},{duration:.3,delay:.17});navigator.vibrate?.(18)}
function hint(){const n=(ui.taps||[]).length;const h=$('#hint'),x=t(n===0?'tapStart':n===1?'tapNext':'tapMore');if(h.textContent!==x){h.textContent=x;if(h._on)anim(h,{opacity:[.3,1]},{duration:.16})}pop(h,true)}
/* drawing mode: other reports step back, and with a keyboard the map takes focus and a crosshair marks where Enter will drop a point */
let tap=null;
function draw(on){document.body.classList.toggle('drawing',on);view.tone(on?'draw':'clear');if(on){const[x,y]=view.aim();$('#aim').style.left=x+'px';$('#aim').style.top=y+'px'}else{tap=null;view.onTap(null)}}
$('#map').addEventListener('keydown',e=>{if(!view||e.target!==surface())return;
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d)return view.nudge(...d);
  if(tap&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tap(view.center())}});
let keys=false;addEventListener('keydown',()=>keys=true,true);addEventListener('pointerdown',()=>keys=false,true);
function startTap(){
  draw(true);hint();
  view.onTap(tap=p=>{const q=snap(p),T=ui.taps||(ui.taps=[]);if(!T.length)T.push([q]);else{const h=handles();const a=h[h.length-1];if(dist(a,q)<2)return;const w=route(a,q);ui.along=ui.along||!!w.along;T.push(w.slice(1))}paintDraft();hint();show('report',{},true)});
  if(keys)setTimeout(()=>surface()?.focus({preventScroll:true}),30);
}
function toStep2(){const st=view.nearest(mid(ui.draft));if(!ui.typed)ui.street=st?.name||'';ui.rstep=2;pop($('#hint'),false,-6);draw(false);setSheet('full');show('report')}
function beginReport(){Object.assign(ui,{draft:[],taps:[],along:false,rstep:1,run:(ui.run||0)+1,sev:null,street:'',note:'',photo:null,typed:false});view.select(null);ui.rstep=1;setSheet('');startTap();show('report')}
function endReport(keep){draw(false);pop($('#hint'),false,-6);view.setDraft(null);if(!keep)ui.draft=ui.taps=null;setSheet('')}
function hereReport(){
  const run=ui.run,btn=body.querySelector('[data-act=here]');if(btn){btn.disabled=true;btn.lastChild.textContent=t('finding')}
  const live=()=>ui.run===run&&ui.screen==='report'&&ui.rstep===1,back=()=>{if(live())show('report',{},true)};
  locate(p=>{if(!live())return;
    if(away(p)){back();return offerHome(p,endReport)}
    const st=view.nearest(p);let seg;
    if(st&&st.coords){let bi=0,bd=1e9;st.coords.forEach((q,i)=>{const dd=dist(p,q);if(dd<bd){bd=dd;bi=i}});seg=clip(st.coords.slice(bi),30)}
    if(!seg||seg.length<2){const dx=15/(111320*Math.cos(rad(p[1])));seg=[[p[0]-dx,p[1]],[p[0]+dx,p[1]]]}
    ui.taps=[[seg[0]],seg.slice(1)];paintDraft();toStep2()},()=>live()?back():false);
}
const away=p=>!city||dist(p,[city.lon,city.lat])>30000;
const offerHome=(p,first)=>toast(t('notHere',{c:city.name}),t('goThere'),()=>{first?.();goTo(p)});
function locate(cb,fail){
  if(mode!=='live'||!navigator.geolocation){fail?.();return toast(t('locNA'))}
  navigator.geolocation.getCurrentPosition(pos=>{const p=[pos.coords.longitude,pos.coords.latitude];if(!away(p)){me=p;view?.setMe()}cb&&cb(p)},()=>{if(fail&&fail()===false)return;toast(t('locBlocked'))},{enableHighAccuracy:true,timeout:9000});
}
$('#fab').onclick=beginReport;
$('#zin').onclick=()=>view.zoom(1);$('#zout').onclick=()=>view.zoom(-1);
$('#loc').onclick=()=>{const id=city.id;locate(p=>{if(id!==city.id||!ov.hidden)return;if(away(p))return offerHome(p);view.fly(p);if(ui.screen==='list')show('list',{},true)});};
$('#wx').onclick=()=>{if(ui.screen==='forecast'&&(!phone()||sheet.classList.contains('full')))return;ui.rise=phone()&&!sheet.classList.contains('full');setSheet('full');show('forecast')};

/* ---------- find a place ---------- */
/* places and routes are worked out in walk.js, off the main thread, so typing and the map stay smooth */
const walker=(()=>{let w=null,plain=null,n=0;const open=new Map();
  const load=()=>plain||(plain=new Promise((res,rej)=>{if(window.Walk)return res(window.Walk);const s=document.createElement('script');s.src='walk.js';s.onload=()=>res(window.Walk);s.onerror=rej;document.head.append(s)}));
  const direct=(fn,arg)=>load().then(W=>W[fn](arg));
  const make=()=>{try{w=new Worker('walk.js');w.onmessage=e=>{const p=open.get(e.data.id);open.delete(e.data.id);if(p)'err'in e.data?p.rej(new Error(e.data.err)):p.res(e.data.ok)};
    w.onerror=()=>{w=false;for(const p of open.values())direct(p.fn,p.arg).then(p.res,p.rej);open.clear()}}catch(e){w=false}};
  return(fn,arg)=>{if(w===null)make();return w?new Promise((res,rej)=>{open.set(++n,{res,rej,fn,arg});w.postMessage({id:n,fn,arg})}):direct(fn,arg)}})();
const KIND_IC={cafe:'coffee',ice_cream:'coffee',restaurant:'food',fast_food:'food',bakery:'shop',bar:'food',beer:'food',shop:'shop',grocery:'shop',clothing_store:'shop',pharmacy:'shop',railway:'train',entrance:'train',bus:'train'};
const placeIc=p=>KIND_IC[p.cls]||'pin';
const kindOf=p=>p.cls==='street'?t('street'):T.en['k_'+p.cls]?t('k_'+p.cls):'';
const placeMeta=p=>[kindOf(p),p.street&&p.street!==p.name?p.street:''].filter(Boolean).join(' · ');
/* the placeholder map has no places, only its own streets */
const schemNet=()=>({ways:view.streets().map(s=>({c:s.coords,k:1,l:0})),names:view.streets().map(s=>({name:s.name,path:false,c:s.coords}))});
let finding=null,findN=0,hits=[],wide=null;
const fBox=$('#find'),fQ=$('#findQ'),fRes=$('#findRes');
const findAt=()=>me&&!away(me)?me:trip?.from?.at||view?.center()||[city.lon,city.lat];
const placeKey=()=>'places:'+city.id;
function findText(){fQ.placeholder=t(finding==='from'?'findFrom':'find');fQ.setAttribute('aria-label',fQ.placeholder);$('#findBack').setAttribute('aria-label',t(finding?'back':'find'));$('#findX').setAttribute('aria-label',t(finding?'clear':'closeRoute'));
  if(!finding)fQ.value=trip?trip.to.name:'';$('#findX').hidden=!fQ.value;fBox.classList.toggle('has',!!trip&&!finding)}
function openFind(kind='to'){
  if(finding===kind||!view)return;const was=fBox.querySelector('.bar').getBoundingClientRect(),first=!finding;finding=kind;endTitle();document.body.classList.add('finding');fQ.setAttribute('aria-expanded',true);
  fQ.value=kind==='to'&&trip?trip.to.name:'';findText();
  for(const s of['#sheet','#fab','#ctrls','#cityBtn','#wx','#map'])$(s).inert=phone();
  if(document.activeElement!==fQ)fQ.focus({preventScroll:true});fQ.select();idleFind();
  if(first&&phone()){const now=fBox.querySelector('.bar').getBoundingClientRect();anim(fBox.querySelector('.bar'),{y:[was.top-now.top,0]},spring);anim(fRes,{opacity:[0,1],y:[18,0]},{...spring,delay:.04})}
  else if(first)anim(fRes,{opacity:[0,1],y:[-6,0]},{duration:.16})}
function closeFind(){
  if(!finding)return;const was=fBox.querySelector('.bar').getBoundingClientRect();finding=null;findN++;document.body.classList.remove('finding');fQ.setAttribute('aria-expanded',false);fQ.removeAttribute('aria-activedescendant');
  for(const s of['#sheet','#fab','#ctrls','#cityBtn','#wx','#map'])$(s).inert=false;fRes.innerHTML='';findText();fQ.blur();
  if(phone()){const now=fBox.querySelector('.bar').getBoundingClientRect();anim(fBox.querySelector('.bar'),{y:[was.top-now.top,0]},spring)}tour?.due()}
const row=(p,i)=>`<button role="option" id="hit${i}" data-hit="${i}">${ic(p.ic||placeIc(p),22)}<span class="txt"><b>${esc(p.name)}</b>${p.meta!==undefined?p.meta?`<small>${esc(p.meta)}</small>`:'':`<small>${esc([placeMeta(p),p.d!==undefined?fmtD(p.d):''].filter(Boolean).join(' · '))}</small>`}</span></button>`;
let cursor=-1;
const say=x=>{$('#say').textContent=x};
function paintHits(groups,foot=''){hits=groups.flatMap(g=>g[1]);cursor=-1;fQ.removeAttribute('aria-activedescendant');let i=0;const html=groups.filter(g=>g[1].length).map(g=>(g[0]?`<div class="lbl">${esc(g[0])}</div>`:'')+g[1].map(p=>row(p,i++)).join('')).join('')+foot;if(fRes.innerHTML!==html)fRes.innerHTML=html}
async function idleFind(){const n=++findN,at=findAt(),far=l=>l.map(p=>({...p,d:dist(at,p.at)})),old=far(store.get(placeKey(),[]).filter(p=>!(finding==='from'&&trip&&p.name===trip.to.name))).slice(0,4);
  const starts=finding==='from'?[{kind:'me',name:t('myLoc'),ic:'gps',meta:''},{kind:'center',name:t('center',{c:city.name}),ic:'pin',meta:'',at:[city.lon,city.lat]}]:[];
  const base=[['',starts],[t('recent'),old]];paintHits(base);if(mode!=='live'||finding==='from')return;
  try{const l=await walker('nearby',{cls:'cafe',at,n:5});if(n===findN&&!fQ.value.trim()||n===findN&&trip&&fQ.value===trip.to.name)paintHits([...base,[t('coffeeNear'),l]])}catch(e){}}
const same=(a,b)=>a.name.toLowerCase()===b.name.toLowerCase()&&dist(a.at,b.at)<90;
const box=()=>{const y=.16,x=y/Math.cos(rad(city.lat));return[city.lon-x,city.lat-y,city.lon+x,city.lat+y].map(v=>v.toFixed(4))};
const KEYS={cafe:'cafe',coffee:'cafe',restaurant:'restaurant',fast_food:'fast_food',bar:'bar',pub:'beer',pharmacy:'pharmacy',supermarket:'grocery',convenience:'grocery',bakery:'bakery',hotel:'lodging',hostel:'lodging',museum:'museum',station:'railway',halt:'railway',tram_stop:'railway',subway_entrance:'entrance',bus_stop:'bus',cinema:'cinema',theatre:'theatre',library:'library',park:'park',hospital:'hospital',clinic:'hospital',university:'college',school:'school',bank:'bank',post_office:'post',attraction:'attraction',castle:'castle',ice_cream:'ice_cream',place_of_worship:'place_of_worship',townhall:'town_hall',house:'address',residential:'street',pedestrian:'street',living_street:'street'};
const clsOf=(k,v)=>KEYS[v]||(k==='highway'?'street':k==='shop'?'shop':k==='building'?'address':k==='place'?'area':k==='office'?'office':k==='tourism'||k==='historic'?'attraction':'');
/* Photon is built for search as you type. Nominatim is not and asks apps not to, so it only gets a search someone asked for */
async function photon(q,at){const b=box(),j=await(await fetch(`https://photon.komoot.io/api?q=${encodeURIComponent(q)}&lat=${at[1].toFixed(2)}&lon=${at[0].toFixed(2)}&zoom=14&limit=10&lang=${lang==='pl'?'default':'en'}&bbox=${b}`,{signal:AbortSignal.timeout?.(5000)})).json();
  return j.features.map(f=>{const p=f.properties,st=[p.street,p.housenumber].filter(Boolean).join(' ');return{name:p.name||st,street:p.name?st||p.district||'':p.district||'',cls:p.name?clsOf(p.osm_key,p.osm_value):'address',at:f.geometry.coordinates}}).filter(p=>p.name)}
async function nominatim(q){const b=box(),j=await(await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8&addressdetails=1&bounded=1&viewbox=${b}&accept-language=${lang}&q=${encodeURIComponent(q)}`,{signal:AbortSignal.timeout?.(8000)})).json();
  return j.map(x=>{const a=x.address||{},st=[a.road,a.house_number].filter(Boolean).join(' ');return{name:x.name||st||x.display_name.split(',')[0],street:st||a.suburb||'',cls:x.name?clsOf(x.category,x.type):'address',at:[+x.lon,+x.lat]}})}
let fT=0;
function runFind(){clearTimeout(fT);const q=fQ.value.trim();$('#findX').hidden=!fQ.value;if(!q)return idleFind();const n=++findN,at=findAt(),live=()=>n===findN&&finding;let local=[],more=[],down=!online||mode!=='live',busy=true;
  const paint=()=>{if(!live())return;const l=[...local];for(const p of more)if(!l.some(o=>same(o,p)))l.push({...p,d:dist(at,p.at)});
    const none=!l.length&&!busy;if(!busy)say(t('cityFound',{h:t(none?'nothing':'results'),n:Math.min(10,l.length)}));const ask=!busy&&down&&online&&mode==='live';if(!l.length&&busy)return;
    paintHits([['',l.slice(0,10)]],(none?`<div class="empty">${esc(t(online?'findNone':'findOff',{c:city.name}))}</div>`:'')+(ask?`<button class="wide" data-wide>${ic('search',22)}<span class="txt"><b>${esc(t('findWide',{c:city.name}))}</b></span></button>`:''))};
  const near=ring=>walker('search',{q,at,ring,extra:mode==='live'?null:{pois:[],names:schemNet().names}}).then(l=>{if(live()){local=l;paint()}},()=>{});
  const wideNet=down?Promise.resolve():wait(260).then(()=>live()&&photon(q,at)).then(l=>{if(l){more=l;paint()}},()=>{down=true});
  Promise.all([near(false).then(()=>mode==='live'&&live()?near(true):0),wideNet]).then(()=>{busy=false;paint()})}
async function searchWide(){const q=fQ.value.trim();if(!q)return;const n=++findN,at=findAt(),b=fRes.querySelector('.wide b');if(b)b.textContent=t('finding2');
  try{const l=(await nominatim(q)).map(p=>({...p,d:dist(at,p.at)}));if(n!==findN||!finding)return;const all=[...hits.filter(h=>h.at&&!l.some(o=>same(o,h))),...l].slice(0,12);paintHits([['',all]],all.length?'':`<div class="empty">${esc(t('findNone',{c:city.name}))}</div>`)}
  catch(e){if(n===findN&&finding)toast(t('searchFail'))}}
fQ.addEventListener('focus',()=>{if(!finding)openFind('to')});
fQ.addEventListener('click',()=>{if(!finding)openFind('to')});
fQ.addEventListener('input',()=>{if(!finding){const v=fQ.value;openFind('to');fQ.value=v}runFind()});
fQ.addEventListener('keydown',e=>{const b=[...fRes.querySelectorAll('button')];
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!b.length)return;cursor=e.key==='ArrowDown'?(cursor+1)%b.length:cursor<1?b.length-1:cursor-1;b.forEach((x,i)=>x.setAttribute('aria-selected',i===cursor));b[cursor].scrollIntoView({block:'nearest'});b[cursor].id&&fQ.setAttribute('aria-activedescendant',b[cursor].id)}
  if(e.key==='Enter'){e.preventDefault();const x=b[Math.max(0,cursor)];if(x)x.click();else searchWide()}
  if(e.key==='Tab'&&!phone())closeFind()});
/* pressing a result must not take focus from the field first, or the phone's keyboard moves the list away */
fRes.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')e.preventDefault()});
fRes.addEventListener('scroll',()=>{if(phone()&&document.activeElement===fQ&&fRes.scrollTop>12)fQ.blur()},{passive:true});
fRes.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if('wide'in b.dataset)return searchWide();const p=hits[+b.dataset.hit];if(!p)return;
  if(finding==='from'){closeFind();if(p.kind==='me')return startHere(true);trip.auto=false;trip.from=p.kind==='center'?{kind:'center',at:p.at}:{kind:'place',name:p.name,at:p.at};stopWatch();return plan()}
  goPlace(p)});
$('#findBack').onclick=()=>finding?closeFind():fQ.focus();
$('#findX').onclick=()=>{if(finding){fQ.value='';runFind();fQ.focus()}else endTrip()};
addEventListener('pointerdown',e=>{if(finding&&!phone()&&!fBox.contains(e.target))closeFind()},true);

/* ---------- the walk there ---------- */
let trip=null,planN=0,watchId=null;
const activeIce=()=>reports.filter(r=>r.status!=='treated');
const iceSig=()=>'#'+activeIce().map(r=>r.id+r.sev).join();
const fromName=f=>!f?t('locating'):f.kind==='me'?t('myLoc'):f.kind==='center'?t('center',{c:city.name}):f.name;
function goPlace(p){const {name,cls,at,street}=p,keep=store.get(placeKey(),[]).filter(o=>!same(o,p));store.set(placeKey(),[{name,cls,at,street},...keep].slice(0,6));
  trip={to:{name,cls,at,street},from:trip&&!trip.auto?trip.from:null,pick:0};closeFind();findText();setSheet('');show('route');
  view.setRoute({main:[at,at],icy:[],alt:null,from:at,to:at,me:true,icon:placeIc(p)});view.frame([at]);
  trip.from?plan():startHere(false)}
/* start from where the person is; while that is unknown, or they are in another city, start in the centre and say so */
function startHere(asked){const own=trip,centre=()=>{own.from={kind:'center',at:[city.lon,city.lat]};own.auto=true;plan()};
  const mine=()=>{own.from={kind:'me',at:me};own.auto=false;follow();plan()};
  if(me&&!away(me))return mine();if(mode!=='live'||!navigator.geolocation){if(asked)toast(t('locNA'));return own.from?0:centre()}
  if(asked){own.from=null;show('route',{},true)}
  const slow=setTimeout(()=>{if(trip===own&&!own.from)centre()},3500);
  navigator.geolocation.getCurrentPosition(pos=>{clearTimeout(slow);if(trip!==own||own.from&&!own.auto)return;const p=[pos.coords.longitude,pos.coords.latitude];if(away(p)){toast(t('awayStart',{c:city.name}));if(!own.from)centre();return}me=p;view.setMe();mine()},
    ()=>{clearTimeout(slow);if(trip!==own)return;if(asked)toast(t('locBlocked'));if(!own.from)centre()},{enableHighAccuracy:true,timeout:9000,maximumAge:30000})}
/* the dot moves along while walking; wandering off the line works out a new one from there */
function stopWatch(){if(watchId!==null)navigator.geolocation.clearWatch(watchId);watchId=null}
function follow(){stopWatch();let last=Date.now();watchId=navigator.geolocation.watchPosition(pos=>{const p=[pos.coords.longitude,pos.coords.latitude];if(!trip||away(p))return;me=p;view.setMe();
  const r=trip.res?.routes?.[trip.pick];if(!r||trip.from?.kind!=='me'||pos.coords.accuracy>40||Date.now()-last<8000)return;let d=Infinity;for(let i=1;i<r.coords.length;i++)d=Math.min(d,dist(p,near(p,r.coords[i-1],r.coords[i])));
  if(d>45){last=Date.now();trip.from.at=p;plan({keep:true,still:true})}},()=>{},{enableHighAccuracy:true,maximumAge:5000})}
async function plan(o={}){if(!trip?.from)return;const own=trip,n=++planN;trip.sig=iceSig();trip.err=null;if(!o.keep){trip.res=null;trip.pick=0}if(ui.screen==='route')show('route',{},true);
  let res=null,err=null;try{res=await walker('route',{from:own.from.at,to:own.to.at,ice:activeIce().map(r=>({id:r.id,sev:r.sev,coords:r.coords,wide:!!r.sample})),net:mode==='live'?null:schemNet()})}catch(e){err=e}
  if(n!==planN||trip!==own)return;if(err&&o.keep&&own.res)return;own.res=res;own.err=err;if(!res?.routes?.[own.pick])own.pick=0;
  if(ui.screen==='route'){show('route',{},true);if(!o.keep)anim(body.querySelectorAll('.opts>*,.opts~*'),{opacity:[0,1],y:[10,0]},{...spring,delay:stagger(.04)})}
  paintTrip(!o.keep);if(res?.routes&&!o.still)view.frame([own.from.at,own.to.at,...res.routes.flatMap(r=>r.coords)])}
function paintTrip(play){const r=trip?.res?.routes;if(!r)return;const m=r[trip.pick],a=r[1-trip.pick];view.setRoute({main:m.coords,icy:m.icy,alt:a?.coords,from:trip.from.at,to:trip.to.at,me:trip.from.kind==='me',icon:placeIc(trip.to),play})}
function dropTrip(){if(finding)closeFind();trip=null;planN++;stopWatch();view?.setRoute(null);findText()}
function endTrip(){dropTrip();setSheet('');show('list')}
const mRound=m=>Math.max(10,Math.round(m/10)*10);
function vRoute(){if(!trip)return vList();
  const R=trip.res,r=R?.routes,opt=(x,i)=>{const icyWay=x.ice>0,two=r.length>1,title=i===0&&two?t(icyWay?'leastIce':'clearWay'):two?t('quickest'):t(icyWay?'onlyWay':R.known?'clearWay':'onlyWay'),
      extra=icyWay?`<em>${t('iceOn',{n:mRound(x.ice)})}</em>`:i===0&&two&&x.m-r[1].m>=10?t('longer',{n:mRound(x.m-r[1].m)}):'';
      return `<button class="opt" data-way="${i}" aria-pressed="${trip.pick===i}"><span class="txt"><h3>${esc(title)}</h3><p>${fmtD(x.m)}${extra?' · '+extra:''}</p></span><b>${esc(t('minutes',{n:x.min}))}</b></button>`};
  const say=(k,v,btn)=>`<div class="opts"><div class="box" style="margin:0"><p style="margin:0">${esc(t(k,v))}</p>${btn?`<button class="btn w" style="margin-top:12px" data-act="${btn}">${t(btn==='replan'?'again':'changeStart')}</button>`:''}</div></div>`;
  const cur=r?.[trip.pick],note=!r?'':cur.ice?(r.length===1||trip.pick===0?'iceNote':''):R.known?'clearNote':'unknownNote';
  const main=trip.err?say('routeFail',{},'replan'):!R?`<div class="opts" aria-busy="true"><div class="opt sk-card"><span class="txt"><i class="sk" style="width:46%"></i><i class="sk s" style="width:30%"></i></span></div></div>`
    :R.far?say('farWalk',{d:fmtD(R.far)},'start'):R.here?say('hereAlready'):R.none?say('noWay',{},'start')
    :`<div class="opts">${r.map(opt).join('')}</div>${note||R.known?`<p class="note">${[note&&t(note),reports.some(x=>x.sample)&&t('sampleRoute')].filter(Boolean).join(' ')}</p>`:''}
    <div class="box"><div class="up" style="margin-bottom:14px">${t('way')}</div><ol class="dir">${cur.steps.map(s=>`<li>${ic(s.turn==='left'?'left':s.turn==='right'?'right':'up',20)}<span class="txt"><small>${t('turn_'+s.turn)}</small>${esc(s.name||t('walkway'))}</span><span class="mut">${fmtD(s.m)}</span></li>`).join('')}<li>${ic(placeIc(trip.to),20)}<span class="txt"><small>${t('arriveAt')}</small>${esc(trip.to.name)}</span></li></ol></div>`;
  return `<div class="row" style="justify-content:space-between"><button class="back" data-act="endTrip">${ic('close',16)}${t('close')}</button><button class="back from" data-act="start" aria-label="${esc(t('from')+': '+fromName(trip.from)+'. '+t('changeStart'))}">${ic('gps',18)}<span>${esc(t('from'))} <u>${esc(fromName(trip.from))}</u></span></button></div>
  <h2>${esc(trip.to.name)}</h2><div class="mut">${esc(placeMeta(trip.to))||'&nbsp;'}</div>${main}`}

/* ---------- offline ---------- */
function net(){online=navigator.onLine;$('#offTag').hidden=online;if(online&&view&&city&&ov.hidden){if(!wx||wx.stale)loadWx();if(noMap)again()}}
addEventListener('online',()=>{net();toast(t('online'))});addEventListener('offline',net);

/* ---------- city title card (the location reveal) ---------- */
function titleCard(){
  const el=$('#tcard');$('#tcN').textContent=city.name;
  const real=wx&&!wx.sample,tm=new Date(Date.now()+(real?wx.off*1000:0)).toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit',...(real?{timeZone:'UTC'}:{})});$('#tcK').textContent=tm+(wx?` · ${Math.round(wx.now)}°`:'');
  const n=titleCard.n=(titleCard.n||0)+1;titleCard.a?.stop?.();view.tone('title');el.style.opacity='1';el.style.transform='none';el.hidden=false;if(reduce||!M){clearTimeout(titleCard.t);titleCard.t=setTimeout(()=>{el.hidden=true;view.tone('clear');tour?.due()},2400);return}
  anim($('#tcK'),{opacity:[0,1],x:[-12,0]},{...spring,delay:.25});
  anim($('#tcN'),{opacity:[0,1],x:[-28,0]},{type:'spring',stiffness:260,damping:28,delay:.33});
  clearTimeout(titleCard.t);titleCard.t=setTimeout(()=>{titleCard.a=anim(el,{opacity:[1,0],x:[0,18]},{duration:.4,easing:'ease-in'});ended(titleCard.a).then(()=>{if(titleCard.n===n){el.hidden=true;tour?.due(250)}});view.tone('clear')},2900);
}

/* any next step sends the title off early */
function endTitle(){const el=$('#tcard');if(el.hidden)return;clearTimeout(titleCard.t);titleCard.n++;const n=titleCard.n;ended(anim(el,{opacity:[1,0]},{duration:.16})).then(()=>{if(titleCard.n===n)el.hidden=true});view.tone('clear')}

/* ---------- city picker ---------- */
const ov=$('#cityOv'),behind=['#map','#top','#ctrls','#sheet','#fab'].map($);
let frost=null;
const tubes=$$('#logo .tube');
const light=(k,on=true)=>$(`#logo [data-l=${k}] .on`)?.classList.toggle('lit',on);
function pane(){ // frosted glass over the whole screen, lit by the sign
  const c=$('#frost'),b=$('#logo').getBoundingClientRect();c.style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>ov.classList.remove('boot')));
  frost?.stop();frost=new Frost(c,{base:'#0d0d0d',reach:.62,density:1.15,seed:11,light:{x:b.left+b.width*.34,y:b.top+b.height*.22,r:Math.max(150,b.width*1.19)}});
}
function lock(on){behind.forEach(e=>e.inert=on)}
/* nav: the latest decision about where to go. Late replies for an older one are dropped */
let nav=0;
function openCity(first){
  nav++;ov.fade?.cancel?.();ov.out?.cancel?.();ov.out=null;ov.style.opacity=1;requestAnimationFrame(()=>ov.style.opacity=1);ov.classList.remove('melting');idleLoc();
  clearTimeout(toast.t);if(!first)pop($('#toast'),false,-8);ov.at=first?0:performance.now();
  ov.hidden=false;ov.classList.remove('busy');ov.scrollTop=0;lock(true);ov.focus({preventScroll:true});$('#cityClose').hidden=!!first;$('#cityQ').value='';renderCities(presets(),t(mode==='live'?'popular':'previewCities'));
  $('#useLoc').disabled=mode!=='live';
  ov.querySelector('.wrap').style.opacity=1;pane();if(reduce)frost.still();else frost.grow(first?2200:1100);
  /* over a live map the glass clouds over instead of dropping like a shutter */
  if(!first&&M){$('#frost').style.opacity=$('#logo').style.opacity=0;ov.fade=anim($('#frost'),{opacity:[0,1]},{duration:.32,easing:'ease-out'});anim($('#logo'),{opacity:[0,1]},{duration:.3,delay:.08})}
  tubes.forEach(g=>light(g.dataset.l,false));['i','c','e'].forEach((k,i)=>setTimeout(()=>light(k),reduce?0:260+i*190));
  anim($$('#logo .paint'),{opacity:[0,1]},{duration:.5});anim($('#ovForm').children,{opacity:[0,1],y:[12,0]},{...spring,delay:stagger(.05,{startDelay:first?0:.12})});
}
async function closeOv(x=innerWidth/2,y=innerHeight/2){
  const at=document.activeElement,held=at===document.body||ov.contains(at);lock(false);if(held)$('#cityBtn').focus({preventScroll:true});
  const early=ov.at&&!ov.classList.contains('busy')&&performance.now()-ov.at<420;
  if(early&&!reduce){const c=$('#frost'),o=getComputedStyle(c).opacity;ov.fade?.stop?.();c.style.opacity=o}
  const n=nav;
  if(reduce||early||!frost){frost?.stop();const f=ov.out=anim(ov,{opacity:[1,0]},{duration:.16});await ended(f);if(n!==nav)return;ov.hidden=true;ov.classList.remove('busy');
    /* the animation leaves its last value behind, so it is dropped before the picker can open again */
    f?.cancel?.();requestAnimationFrame(()=>ov.style.opacity=1);return}
  anim(ov.querySelector('.wrap'),{opacity:[1,0]},{duration:.16});ov.classList.add('melting');await frost.melt(x,y);if(n!==nav)return;ov.hidden=true;ov.classList.remove('melting','busy');ov.querySelector('.wrap').style.opacity=1;
}
/* the sign is the loader: I lights when the map is up, C when the streets are in, E when the weather is */
async function arrive(x,y,fly){
  ov.classList.add('busy');$('#ovLoad').textContent=t('loadingCity',{c:city.name});watch();
  const on=(p,k)=>p.then(()=>light(k)),map1=new Promise(r=>view.styled(r)),map2=new Promise(r=>view.ready(r)).then(loadReports),sky=loadWx();
  /* streets and reports load behind the glass at landing height, so the flight comes down onto a finished map */
  await Promise.race([Promise.all([on(map1,'i'),on(map2,'c'),on(sky,'e'),wait(reduce?0:620)]),wait(6500)]);
  if(fly&&!reduce){flying=true;view.prep();await Promise.race([new Promise(r=>view.whenIdle?view.whenIdle(r):r()),wait(1100)])}
  ['i','c','e'].forEach(k=>light(k));if(!reduce)await wait(260);
  if(fly)view.intro();wait(3400).then(()=>flying=false);closeOv(x,y);wait(reduce?0:380).then(titleCard);
}
function renderCities(list,head,q=''){
  $('#cityRes').innerHTML=`<div class="lbl" style="margin-top:16px">${esc(head)}</div>`+list.map((c,i)=>`<button data-ci="${i}"><b>${esc(c.name)}</b><small>${esc(c.sub||'')}</small></button>`).join('')+(q?`<button class="wide" data-every>${ic('search',20)}<b>${esc(t('cityEvery',{q}))}</b></button>`:'');
  $('#cityRes').onclick=e=>{if(e.target.closest('[data-every]'))return everyCity();const b=e.target.closest('[data-ci]');if(b)pickCity(list[+b.dataset.ci],e)};
}
/* suggestions while typing come from Photon. Nominatim's rules forbid that, so it is only asked when someone presses Search */
const foundCities=(l,q,more)=>{const seen=new Set();l=l.filter(c=>{const k=c.name.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()+'|'+c.lat.toFixed(1)+'|'+c.lon.toFixed(1);return c.name&&!seen.has(k)&&seen.add(k)}).slice(0,6);
  const h=t(l.length?'results':'nothing');renderCities(l,h,more?q:'');say(t('cityFound',{h,n:l.length}))};
const cityQ=()=>$('#cityQ').value.trim();
let qT=0,cityN=0,asked={};
$('#cityQ').addEventListener('input',()=>{
  const q=cityQ(),n=++cityN;clearTimeout(qT);
  if(mode!=='live'){const f=presets().filter(p=>p.name.toLowerCase().includes(q.toLowerCase()));return renderCities(f,t(f.length?'previewCities':'searchHosted'))}
  if(!online)return renderCities(presets(),t('searchOffline'));
  if(q.length<2)return renderCities(presets(),t('popular'));
  qT=setTimeout(async()=>{try{const j=await(await fetch(`https://photon.komoot.io/api?q=${encodeURIComponent(q)}&limit=10&layer=city&lang=${lang==='pl'?'default':'en'}`,{signal:AbortSignal.timeout?.(5000)})).json();
    /* big places first: "katow" should offer Katowice before a village called Katov */
    const size=f=>(['city','town'].indexOf(f.properties.osm_value)+3)%3;if(n===cityN)foundCities(j.features.sort((a,b)=>size(a)-size(b)).map(f=>{const p=f.properties;return{name:p.name,sub:[p.state,p.country].filter(Boolean).join(', '),lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0]}}),q,true)}catch(err){if(n===cityN)renderCities([],t('searchFail'),q)}},300);
});
async function everyCity(){
  const q=cityQ();if(q.length<2||mode!=='live'||!online)return;clearTimeout(qT);const n=++cityN,k=lang+q.toLowerCase(),b=$('#cityRes [data-every]');
  if(b){b.disabled=true;b.querySelector('b').textContent=t('finding2')}
  try{const l=asked[k]||(asked[k]=(await(await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=${lang}&q=${encodeURIComponent(q)}`,{signal:AbortSignal.timeout?.(8000)})).json()).map(x=>({name:x.name||x.display_name.split(',')[0],sub:x.display_name.split(',').slice(1).join(',').trim(),lat:+x.lat,lon:+x.lon})));
    if(n===cityN)foundCities(l,q,false)}catch(err){if(n===cityN)renderCities([],t('searchFail'),q)}
}
$('#cityQ').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();everyCity()}});
const idleLoc=()=>{const b=$('#useLoc');b.disabled=mode!=='live';b.querySelector('span').textContent=t('useLoc')};
async function goTo(p){
  if(ov.hidden)openCity(false);const n=nav;let name='';
  try{const j=await(await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&accept-language=${lang}&lat=${p[1].toFixed(3)}&lon=${p[0].toFixed(3)}`,{signal:AbortSignal.timeout?.(4000)})).json();name=j.address?.city||j.address?.town||j.address?.village||j.name||''}catch(e){}
  if(n===nav)pickCity({name:name||t('here2'),lat:+p[1].toFixed(3),lon:+p[0].toFixed(3)},null,p)}
$('#useLoc').onclick=()=>{const n=++nav,b=$('#useLoc');b.disabled=true;b.querySelector('span').textContent=t('finding');locate(p=>{if(n===nav)goTo(p)},()=>{if(n!==nav)return false;idleLoc()})};
$('#cityClose').onclick=e=>closeOv(e.clientX||undefined,e.clientY||undefined);
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(finding)return closeFind();if(!ov.hidden){if(!$('#cityClose').hidden)closeOv();return}const b=body.querySelector('.back');if(b)b.click()});
addEventListener('resize',()=>{if(ov.hidden||!frost||ov.classList.contains('melting'))return;pane();frost.still()});
$('#cityBtn').onclick=()=>openCity(false);
$$('#ovLang [data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
function pickCity(c,e,at){nav++;
  city={id:cityId(c),name:c.name,lat:c.lat,lon:c.lon};store.set('city',city);
  $('#cityName').textContent=city.name;names();me=at||null;view?.setMe();loaded=false;reports=[];wx=null;$('#rime').style.opacity=0;
  tubes.forEach(g=>light(g.dataset.l,false));dropTrip();
  if(!view)makeView();else{view.setReports([]);ui.screen='list';ui.sel=null;show('list',{},true)}
  setSheet('');view.setCity();arrive(e?.clientX||undefined,e?.clientY||undefined,true);
}

/* ---------- first visit ---------- */
/* the report the first note points at: a pink one, whole and clear of the panels if there is one */
let iceId=null;
const iceBox=r=>{const q=r.coords.map(view.at),m=view.at(mid(r.coords)),x=[...q.map(p=>p[0]),m[0]-17,m[0]+17],y=[...q.map(p=>p[1]),m[1]-42,m[1]+4],l=Math.min(...x),u=Math.min(...y);return{x:l,y:u,w:Math.max(...x)-l,h:Math.max(...y)-u,r:8}};
/* the safe areas are formulas, so the browser has to lay one out before it is a number */
const inset=k=>{const e=document.createElement('i');e.style.cssText=`position:fixed;visibility:hidden;width:0;height:var(${k})`;document.body.append(e);const h=e.offsetHeight;e.remove();return h},SAB=()=>inset('--sab');
/* whole, clear of every panel, and with room next to it for a note */
const inView=b=>{const c=$('#ctrls').getBoundingClientRect(),p=phone(),l=p?14:432,top=findLow()+18,W=innerWidth,H=innerHeight,low=H-(p?peek+SAB():90)-14,note=H<601?285:350,
    clear=b.x>l&&b.y>top&&b.y+b.h<low&&(b.x+b.w<c.left-14||b.y>c.bottom+14&&b.x+b.w<W-20);
  return clear&&(H-(p?82+SAB():14)-b.y-b.h-16>=note||b.y-30>=note||W-b.x-b.w>=396||b.x-l>=396)};
const findLow=()=>Math.max($('#find').getBoundingClientRect().bottom,$('#wx').getBoundingClientRect().bottom);
async function aimIce(){
  const l=reports.filter(r=>r.status!=='treated').sort((a,b)=>(b.sev>1)-(a.sev>1)||dist(refPt(),mid(a.coords))-dist(refPt(),mid(b.coords)));if(!l.length)return false;
  const hit=l.find(r=>r.sev>1&&inView(iceBox(r)));if(hit){iceId=hit.id;return true}
  /* none in a good spot: bring the nearest one under the search bar, where a note fits below it */
  const r=l[0],m=mid(r.coords),b=iceBox(r),W=innerWidth,p=phone();iceId=r.id;
  view.put(m,[p?(W>innerHeight?W*.3:W*.42):414+(W-414)/2,findLow()+24+Math.min(view.at(m)[1]-b.y,110)]);
  await Promise.race([new Promise(ok=>view.whenIdle?setTimeout(()=>view.whenIdle(ok),60):ok()),wait(1800)]);return true}
const tour=window.Tour?.({t,ic,anim,ended,spring,reduce,store,lock,inset,aimIce,sev:n=>({c:SEV[n].c,icon:sevIc(n,20)}),
  hasIce:()=>reports.some(r=>r.status!=='treated'),iceRect:()=>{const r=reports.find(x=>x.id===iceId);return r?iceBox(r):null},
  openIce:()=>{ui.ref=refPt();ui.sel=iceId;ui.from='list';ui.confirmDel=false;setSheet('');show('detail')},
  find:()=>{fQ.focus({preventScroll:true});openFind('to')},
  /* on the map, nothing open, nothing moving */
  calm:()=>!!view&&loaded&&!flying&&$('#tcard').hidden&&still()&&!sheet.classList.contains('drag'),still});
function still(){return ov.hidden&&!finding&&!trip&&ui.screen==='list'&&!noMap&&!sheet.classList.contains('full')}

/* ---------- boot ---------- */
function makeView(){
  view=mode==='live'?mlView():schemView();surface()?.setAttribute('aria-label',t('mapL'));
  view.onSelect(id=>{ui.ref=refPt();ui.sel=id;ui.from=trip?'route':'list';ui.confirmDel=false;setSheet('');show('detail')});
  /* the list says "near map center", so it has to follow the map */
  view.setMe();
  view.onMove(()=>{if(ui.screen==='list'&&loaded&&!me&&!flying)show('list',{},true)});
  $('#modeTag').hidden=mode==='live';show('list',{},true);
}
function boot(){
  $('#cityName').textContent=city.name;ov.hidden=false;ov.style.opacity=1;lock(true);ov.classList.add('busy');$('#ovLoad').textContent=t('loadingCity',{c:city.name});
  pane();if(reduce)frost.still();else frost.grow(1400);tubes.forEach(g=>light(g.dataset.l,false));
  makeView();arrive(undefined,undefined,false);
}
/* hovering a card lights its stretch on the map */
body.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse'||!view)return;const c=e.target.closest('[data-open]');view.peek(c?c.dataset.open:null)});
body.addEventListener('pointerleave',()=>view&&view.peek(null));
async function detect(){
  if(!window.maplibregl)return'preview';
  if(!navigator.onLine)return'live';
  /* slow is not the same as blocked: only a refused request means there is no real map to wait for */
  return Promise.race([fetch('https://tiles.openfreemap.org/planet').then(r=>r.ok?'live':'preview',()=>'preview'),wait(2500).then(()=>'live')])
}
applyLang();net();
detect().then(m=>{mode=m;if(city)boot();else{if(store.get('tour',null)===null)tour?.newcomer();openCity(true)}});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
