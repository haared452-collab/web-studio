import { StudioMark } from './icons'

export function ServicesArt() {
  return (
    <svg className="services-art" aria-hidden="true" viewBox="0 0 400 308" fill="none">
      <defs>
        <linearGradient id="layout-board" x1="34" y1="7" x2="360" y2="270" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3357ae" stopOpacity=".25" /><stop offset="1" stopColor="#163061" stopOpacity=".03" />
        </linearGradient>
      </defs>
      <g stroke="#6988c9" strokeOpacity=".22">
        <path d="M15 17h366v274H15zM15 67h366M15 133h366M15 211h366M15 251h366M67 17v274m71-274v274m71-274v274m71-274v274m55-274v274" />
        <path d="M15 8v18m-9-9h18m357 265v18m-9-9h18M8 291h373M381 17v274" strokeOpacity=".85" />
      </g>
      <path d="M42 44h236v149H42z" fill="url(#layout-board)" stroke="#85a6f4" strokeOpacity=".6" />
      <path d="M42 65h236m-224-10h4m5 0h4m5 0h4m89 0h68m11 0h21" stroke="#85a6f4" strokeOpacity=".57" />
      <path d="M60 82h92v59H60zm106 0h94v59h-94zM60 152h54v27H60zm63 0h61v27h-61zm70 0h67v27h-67z" fill="#5a7ed5" fillOpacity=".08" stroke="#85a6f4" strokeOpacity=".42" />
      <path d="M70 95h62m-62 10h45m-45 10h28m81 11 18-17 15 9 24-26 12 14" stroke="#9ab7f6" strokeOpacity=".65" />
      <path d="M230 143h77v129h-77z" fill="#15274a" stroke="#89aaff" strokeOpacity=".75" />
      <path d="M241 157h55v11h-55zm0 22h55v27h-55zm0 34h55v25h-55zm0 32h36m-36 8h46" fill="#536fb7" fillOpacity=".16" stroke="#a2bbf7" strokeOpacity=".46" />
      <path d="M278 55h65v87h-36m-165 51v60h88m77-13h50" stroke="#90aefa" strokeOpacity=".45" strokeDasharray="3 5" />
      <circle cx="343" cy="55" r="3" fill="#83a5fb" /><circle cx="142" cy="253" r="2.5" fill="#83a5fb" /><circle cx="357" cy="240" r="2.5" fill="#83a5fb" />
    </svg>
  )
}

export function FaqArt() {
  return (
    <svg className="faq-art" aria-hidden="true" viewBox="0 0 326 174" fill="none">
      <path d="M11 20h268v131H11zM11 63h268m-268 53h268m-257-78h82m-82 9h55m-55 31h137m-137 10h107m-107 9h68m-68 35h89" stroke="#5d7dc0" strokeOpacity=".46" />
      <path d="M11 63h268v53H11z" fill="#3c61ba" fillOpacity=".09" stroke="#7599ec" strokeOpacity=".45" />
      <path d="M249 43h12m-6-6v12m-6 41h12m-12 44h12m-6-6v12" stroke="#94b2fc" strokeOpacity=".6" />
      <path d="M279 89h33m-13-13v26M11 10v20M1 20h20m268 131h-20m10-10v20" stroke="#94b2fc" strokeOpacity=".53" />
    </svg>
  )
}

export function LaunchArt() {
  return (
    <svg className="launch-art" aria-hidden="true" viewBox="0 0 520 240" fill="none">
      <defs>
        <linearGradient id="launch-surface" x1="260" y1="20" x2="260" y2="228" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4b70e9" stopOpacity=".35" /><stop offset="1" stopColor="#4b70e9" stopOpacity=".02" />
        </linearGradient>
      </defs>
      <g stroke="#6a87d7" strokeOpacity=".28">
        <path d="M28 159 261 237 492 159 261 80 28 159Z" />
        <path d="M72 174 305 95m-189 94 233-79m-189 94 233-79m-189 94 233-79m-421 19 233 79m-189-94 233 79m-189-94 233 79m-189-94 233 79" />
        <path d="M96 86v86m330-86v86M261 16v209" strokeDasharray="3 7" />
      </g>
      <g fill="url(#launch-surface)" stroke="#7799fc">
        <path d="m96 149 165 56 165-56-165-55-165 55Z" strokeOpacity=".3" />
        <path d="m96 117 165 56 165-56-165-55-165 55Z" strokeOpacity=".57" />
        <path d="m96 85 165 56 165-56-165-55-165 55Z" />
      </g>
      <path d="M192 84h138m-103-12h68m-91 24h114m-87 12h59" stroke="#99b4ff" strokeOpacity=".56" />
      <circle cx="261" cy="30" r="3" fill="#91afff" /><circle cx="96" cy="85" r="2.5" fill="#91afff" /><circle cx="426" cy="85" r="2.5" fill="#91afff" />
      <path d="M241 17h40m-20-9v18m-16 202h32m-16-9v18" stroke="#99b4ff" strokeOpacity=".52" />
    </svg>
  )
}

export function StudioArt() {
  return (
    <div className="studio-art" aria-hidden="true">
      <div className="studio-art-guides">
        <span className="studio-shadow"><StudioMark /></span>
        <span className="studio-front"><StudioMark /></span>
        <svg className="studio-art-grid" viewBox="0 0 480 388" fill="none" preserveAspectRatio="none">
          <path d="M37 33h406v322H37zM37 194h406M240 33v322M37 33l406 322M443 33 37 355" stroke="currentColor" opacity=".28" />
          <circle cx="240" cy="194" r="126" stroke="currentColor" strokeDasharray="3 7" opacity=".42" />
          <path d="M37 24v18m-9-9h18m397-9v18m-9-9h18M37 346v18m-9-9h18m397-9v18m-9-9h18" stroke="currentColor" opacity=".8" />
        </svg>
      </div>
    </div>
  )
}

export function ContactArt() {
  return (
    <svg className="contact-art" aria-hidden="true" viewBox="0 0 1200 470" fill="none" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="horizon" x1="605" y1="90" x2="603" y2="470" gradientUnits="userSpaceOnUse">
          <stop stopColor="#628afe" stopOpacity=".1" /><stop offset=".52" stopColor="#628afe" stopOpacity=".45" /><stop offset="1" stopColor="#628afe" stopOpacity=".09" />
        </linearGradient>
      </defs>
      <g stroke="url(#horizon)">
        <path d="M0 220h1200M0 239h1200M0 268h1200M0 310h1200M0 370h1200M0 450h1200M600 197v273m0-273L513 470m87-273L403 470m197-273L257 470m343-273L49 470m551-273L0 407m600-210 87 273m-87-273 197 273m-197-273 343 273m-343-273 551 273M600 197l600 210" />
        <path d="M85 70v164m1030-164v164M348 110v110m504-110v110M600 90v107" strokeDasharray="3 10" />
      </g>
      <circle cx="600" cy="197" r="3" fill="#97b4ff" fillOpacity=".75" />
    </svg>
  )
}

export function FooterArt() {
  return (
    <svg className="footer-art" aria-hidden="true" viewBox="0 0 476 104" fill="none">
      <defs>
        <radialGradient id="footer-glow">
          <stop stopColor="#527cfb" stopOpacity=".34" />
          <stop offset="1" stopColor="#527cfb" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="footer-glass" x1="146" y1="27" x2="351" y2="83" gradientUnits="userSpaceOnUse">
          <stop stopColor="#507ad5" stopOpacity=".2" />
          <stop offset="1" stopColor="#456dc9" stopOpacity=".025" />
        </linearGradient>
        <linearGradient id="footer-rails">
          <stop stopColor="#7798df" stopOpacity="0" />
          <stop offset=".27" stopColor="#7798df" stopOpacity=".42" />
          <stop offset=".73" stopColor="#7798df" stopOpacity=".42" />
          <stop offset="1" stopColor="#7798df" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse className="footer-art-glow" cx="249" cy="59" rx="157" ry="38" fill="url(#footer-glow)" />
      <path d="M0 29h476M0 53h476M0 78h476M44 94h388" stroke="url(#footer-rails)" />
      <g stroke="#6688d0" strokeOpacity=".37">
        <path d="M98 17v68m70-68v68m70-68v68m70-68v68m70-68v68" strokeDasharray="2 6" />
        <path d="M118 66 189 42h180l-71 24H118Zm0 10 71-24h180l-71 24H118Zm0 10 71-24h180l-71 24H118Z" fill="url(#footer-glass)" />
        <path d="M118 66v20m180-20v20m71-44v20M189 42v20" />
      </g>
      <path d="M118 66 189 42h180l-71 24H118Zm64-7 33-11h108l-33 11H182Z" stroke="#90aefd" strokeOpacity=".62" />
      <path d="M109 66h18m-9-9v18m242-33h18m-9-9v18M98 24v10m-5-5h10m275 44v10m-5-5h10" stroke="#90aefd" strokeOpacity=".5" />
      <circle cx="118" cy="66" r="1.7" fill="#a5beff" />
      <circle cx="369" cy="42" r="1.7" fill="#a5beff" />
    </svg>
  )
}
