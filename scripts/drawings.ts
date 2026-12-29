// Drawings of things that have no icon, 32 by 32
const row = (count: number, draw: (index: number) => string) => Array.from({ length: count }, (_, i) => draw(i)).join('')
const box = (x: number, y: number, w: number, h: number, fill: string, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const dot = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const path = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`
const line = (d: string, stroke: string, width: number) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`

export const DRAWINGS: Record<string, string> = {
  feather:
    path('M5 29Q3 17 12 8Q20 1 28 2Q30 12 23 20L18 21L19 24Q13 28 5 29', '#f4f7ff') + path('M5 29Q16 18 28 2Q30 12 23 20L18 21L19 24Q13 28 5 29', '#b9c8ec') +
    line('M2 31Q13 20 27 3', '#5b6da8', 1.2) + line('M10 22L8 16M14 17L13 10M19 12L19 5M14 19L20 19M19 13L25 12', '#8ea2d6', 0.8),
  cloud:
    dot(8, 20, 7, '#8fa9d8') + dot(24, 20, 7, '#8fa9d8') + dot(16, 17, 9, '#8fa9d8') + box(7, 18, 18, 9, '#8fa9d8') +
    dot(8, 18.500, 6.500, '#c9dcf6') + dot(24, 18.500, 6.500, '#c9dcf6') + dot(16, 15.500, 9, '#c9dcf6') + box(7, 16, 18, 8, '#c9dcf6') +
    dot(7.500, 17, 5, '#ffffff') + dot(14.500, 13.500, 7, '#ffffff') + dot(22.500, 17, 5, '#ffffff'),
  'bowling-ball':
    dot(16, 16, 14, '#4a35c8') + path('M16 30A14 14 0 0 0 29 11A15 15 0 0 1 8 27.500A14 14 0 0 0 16 30', '#2f2090') +
    dot(10, 9, 2.6, '#9d8cff') + dot(17, 8, 1.8, '#150d4a') + dot(21.500, 10, 1.8, '#150d4a') + dot(18, 13, 1.8, '#150d4a'),
  wheel:
    dot(16, 16, 15, '#3a3a52') + dot(16, 16, 13, '#23233a') + dot(16, 16, 10, '#d5dcec') + dot(16, 16, 8.500, '#7f8db0') +
    line('M16 7V25M7.500 13L24.500 19M10.500 23.500L21.500 8.500M21.500 23.500L10.500 8.500M7.500 19L24.500 13', '#eef2fb', 2) + dot(16, 16, 3, '#eef2fb') + dot(16, 16, 1.400, '#4a5578'),
  anvil:
    path('M2 9H9V7H30V12Q22 13 21 18V21H25V26H8V21H12V18Q11 15 7 14Q3 13 2 9', '#6b7590') + box(9, 7, 21, 2, '#b3bdd4') + box(8, 24, 17, 2, '#454d66'),
  washer:
    box(4, 2, 24, 28, '#eef2fa', 2) + box(4, 2, 24, 6, '#c3cde0', 2) + dot(23, 5, 1.6, '#ff6a4a') + box(7, 4, 8, 2, '#5a6a8c') +
    dot(16, 19, 9, '#8d9ab8') + dot(16, 19, 7, '#2c6fc0') + path('M9.500 20Q13 17 16 20T22.500 20A7 7 0 0 1 9.500 20', '#8fe0ff'),
  fridge:
    box(7, 1, 18, 29, '#e8503a', 2) + box(7, 11, 18, 1.4, '#8e2418') + box(21, 1, 4, 29, '#c03a28', 2) +
    box(9.500, 4, 2, 5, '#ffe9e0') + box(9.500, 14, 2, 8, '#ffe9e0') + box(9, 30, 3, 2, '#3a2a30') + box(20, 30, 3, 2, '#3a2a30'),
  piano:
    path('M3 15L6 3Q18 1 22 7T30 13V15Z', '#3b3560') + path('M7 14L9 5Q17 4 20 9T27 14Z', '#d99a45') + line('M10 13L11 6M13 13L14 6M16 13L17 7M19 13V9', '#fff0c0', 0.6) +
    box(2, 15, 28, 6, '#4a4378', 1) + box(3, 18, 12, 2.4, '#ffffff') + row(6, (i) => box(4.500 + i * 1.8, 18, 0.9, 1.4, '#1a1630')) +
    box(5, 21, 2, 9, '#3b3560') + box(25, 21, 2, 9, '#3b3560') + box(15, 21, 1.6, 8, '#d99a45'),
  tank:
    box(17, 9, 14, 2.2, '#5d7a35') + path('M8 13L10 7H19L21 13Z', '#84a34c') + path('M2 19L5 13H27L30 19Z', '#6d8c3e') +
    box(1, 18, 30, 8, '#37432a', 4) + row(6, (i) => dot(5 + i * 4.4, 22, 2.2, '#a9b98a')) + box(12, 5, 4, 2, '#5d7a35'),
  boeing:
    path('M1 6H5L9 14H4Z', '#2b62d9') + path('M2 15Q3 13 8 13H20Q22 10 25 10Q31 12 31 16Q30 19 25 19H8Q4 19 2 15', '#ffffff') +
    path('M2 15H31Q31 19 25 19H8Q4 19 2 15', '#b9c8e6') + box(4, 15, 26, 1.2, '#2b62d9') + row(9, (i) => box(8 + i * 1.9, 13.600, 0.9, 1, '#24406e')) +
    box(23, 11.200, 5, 1, '#24406e') + path('M12 17H19L11 26H8Z', '#8a9cc4') + box(12, 20, 5, 2.4, '#e8503a', 1) + path('M1 14L6 14L3 17H0Z', '#8a9cc4'),
  station:
    [1, 7, 20, 26].map((x) => box(x, 3, 5, 11, '#3559c8') + box(x, 18, 5, 11, '#3559c8') + line(`M${x} 6.500H${x + 5}M${x} 10.500H${x + 5}M${x} 21.500H${x + 5}M${x} 25.500H${x + 5}`, '#8fb4ff', 0.6)).join('') +
    box(1, 15, 30, 2, '#aab4c8') + box(13, 8, 6, 17, '#f2f4fa', 2) + box(13, 13, 6, 1.4, '#e8a03a') + box(13, 20, 6, 1.4, '#8d9ab8'),
  eiffel:
    path('M15.300 0H16.700L17.500 9L20 19L27 32H21Q20 26 16 26T11 32H5L12 19L14.500 9Z', '#b5763f') + box(12, 18, 8, 1.8, '#7a4a24') +
    box(9, 24, 14, 1.6, '#7a4a24') + box(14, 9, 4, 1.2, '#7a4a24') + line('M15 11L17.500 17M17 11L14.500 17M13 20L18.500 24M19 20L13.500 24', '#f0b878', 0.7),
  submarine:
    path('M1 20Q2 14 9 14H25Q31 15 31 19T25 25H8Q2 25 1 20', '#46536e') + path('M1 20H31Q31 25 25 25H8Q2 25 1 20', '#a83a34') + path('M13 14L14 8H20L21 14Z', '#5d6c8c') +
    box(16, 3, 1.2, 5, '#8d9ab8') + box(16, 3, 3, 1.2, '#8d9ab8') + path('M1 15H4V25H1Z', '#5d6c8c') + row(3, (i) => dot(12 + i * 5, 17, 1.1, '#ffe27a')),
  titanic:
    row(4, (i) => box(8 + i * 4.4, 4, 2.6, 8, '#f0a030') + box(8 + i * 4.4, 4, 2.6, 2, '#2a2438')) + box(6, 11, 20, 3, '#ffffff') + box(4, 14, 24, 3, '#e9ecf5') +
    row(9, (i) => box(6 + i * 2.4, 15, 1, 1, '#34508c')) + path('M0 17H32L29 26H4Z', '#2c2740') + path('M3 24H29.600L29 26H4Z', '#c03a28') + box(3, 6, 0.7, 11, '#c9a070') + box(29, 6, 0.7, 11, '#c9a070'),
  carrier:
    path('M0 15H32L28 24H4Z', '#7c8aa6') + path('M3 21H29.300L28 24H4Z', '#a83a34') + box(0, 14, 32, 1.6, '#475470') + box(19, 7, 6, 7, '#9aa8c4') + box(20, 9, 4, 1.2, '#ffe27a') +
    box(21.500, 3, 1, 4, '#475470') + row(3, (i) => path(`M${2 + i * 5} 14L${3 + i * 5} 10L${6 + i * 5} 14Z`, '#dfe6f4')),
  pyramid:
    path('M16 3L31 28H1Z', '#eab95a') + path('M16 3L31 28H20Z', '#b07a34') + line('M13 8H19M10 13H22M7 18H25M4 23H28', '#8d5d26', 0.7) + path('M16 3L18.400 7H13.600Z', '#fff0b8') + box(8, 25, 2.500, 3, '#5d3a18'),
  gold:
    path('M7 10H25L31 24H1Z', '#ffc21f') + path('M7 10H25L26.500 13H5.700Z', '#fff2a0') + path('M2.300 21H29.700L31 24H1Z', '#c07a0a') + box(11, 15, 10, 3, '#d9920f'),
  lake:
    path('M4 12L10 3L15 11L21 2L29 12Z', '#7d8fb8') + path('M10 3L12.500 7L10 8L8 6.500ZM21 2L24 6L21 7.500L18.500 6Z', '#ffffff') +
    `<ellipse cx="16" cy="19" rx="16" ry="10" fill="#4f9a4a"/><ellipse cx="16" cy="18.500" rx="13.500" ry="7.500" fill="#1f7fe0"/>` +
    line('M7 17H13M16 15H23M11 21H19M21 19H26', '#a8ecff', 1),
  air:
    dot(16, 16, 15.500, '#a8ecff') + dot(16, 16, 12.500, '#6cc6f5') + dot(16, 16, 9, '#2f7fe0') + path('M10 11Q14 7 17 10T14 15T11 16ZM18 16Q23 14 23 18T18 22Z', '#5cc45a') +
    line('M2 12Q8 7 14 9T24 5M4 22Q12 27 18 24T29 21', '#ffffff', 1.600),
  cheese:
    box(2, 13, 28, 9, '#d99a2e') + `<ellipse cx="16" cy="22" rx="14" ry="6" fill="#d99a2e"/><ellipse cx="16" cy="13" rx="14" ry="6.500" fill="#ffd97a"/><ellipse cx="16" cy="13" rx="11" ry="4.600" fill="#ffe7a6"/>` +
    row(5, (i) => box(5 + i * 4.8, 20 + [0, 1.6, 2, 1.6, 0][i], 2.6, 1.6, '#8d5516')),
}
